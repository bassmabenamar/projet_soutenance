<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\UserLessonProgress;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CourseController extends Controller
{
    /**
     * GET /api/courses
     */
    public function index(): JsonResponse
    {
        $courses = Course::where('is_active', true)
            ->orderBy('order')
            ->withCount('lessons')
            ->get();

        return response()->json(['success' => true, 'data' => $courses]);
    }

    /**
     * GET /api/courses/{slug}
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $course = Course::where('slug', $slug)
            ->where('is_active', true)
            ->with(['lessons' => fn($q) => $q->where('is_active', true)])
            ->firstOrFail();

        $user = $request->user();

        // Attach user progress to lessons
        $completedLessonIds = UserLessonProgress::where('user_id', $user->id)
            ->where('completed', true)
            ->pluck('lesson_id')
            ->toArray();

        $course->lessons->transform(function ($lesson) use ($completedLessonIds) {
            $lesson->completed = in_array($lesson->id, $completedLessonIds);
            return $lesson;
        });

        $total     = $course->lessons->count();
        $completed = count($completedLessonIds);

        $course->progress_percentage = $total > 0 ? round(($completed / $total) * 100) : 0;
        $course->completed_lessons   = $completed;

        return response()->json(['success' => true, 'data' => $course]);
    }

    /**
     * POST /api/courses/{courseId}/lessons/{lessonId}/complete
     */
    public function completeLesson(Request $request, int $courseId, int $lessonId): JsonResponse
    {
        $user = $request->user();

        UserLessonProgress::updateOrCreate(
            ['user_id' => $user->id, 'lesson_id' => $lessonId],
            ['completed' => true, 'completed_at' => now()]
        );

        return response()->json(['success' => true, 'message' => 'Lesson marked as completed.']);
    }

    /**
     * GET /api/progress
     */
    public function progress(Request $request): JsonResponse
    {
        $user    = $request->user();
        $courses = Course::where('is_active', true)->with('lessons:id,course_id')->get();

        $completedIds = UserLessonProgress::where('user_id', $user->id)
            ->where('completed', true)
            ->pluck('lesson_id')
            ->toArray();

        $progress = $courses->map(function ($course) use ($completedIds) {
            $total     = $course->lessons->count();
            $done      = $course->lessons->filter(fn($l) => in_array($l->id, $completedIds))->count();
            return [
                'course_id'  => $course->id,
                'slug'       => $course->slug,
                'title'      => $course->title,
                'color'      => $course->color,
                'total'      => $total,
                'completed'  => $done,
                'percentage' => $total > 0 ? round(($done / $total) * 100) : 0,
            ];
        });

        return response()->json(['success' => true, 'data' => $progress]);
    }
}
