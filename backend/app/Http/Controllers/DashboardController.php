<?php

namespace App\Http\Controllers;

use App\Models\UserLessonProgress;
use App\Models\QcmResult;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * GET /api/dashboard
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        // Course progress
        $courses      = Course::where('is_active', true)->with('lessons:id,course_id')->get();
        $completedIds = UserLessonProgress::where('user_id', $user->id)
            ->where('completed', true)->pluck('lesson_id')->toArray();

        $courseProgress = $courses->map(function ($course) use ($completedIds) {
            $total = $course->lessons->count();
            $done  = $course->lessons->filter(fn($l) => in_array($l->id, $completedIds))->count();
            return [
                'course_id'  => $course->id,
                'slug'       => $course->slug,
                'title'      => $course->title,
                'color'      => $course->color,
                'icon'       => $course->icon,
                'total'      => $total,
                'completed'  => $done,
                'percentage' => $total > 0 ? round(($done / $total) * 100) : 0,
            ];
        });

        // Quiz stats
        $quizResults    = QcmResult::where('user_id', $user->id)->get();
        $quizAvg        = $quizResults->count() > 0 ? round($quizResults->avg('percentage')) : 0;
        $recentResults  = QcmResult::where('user_id', $user->id)
            ->with('qcm:id,title,category')
            ->orderByDesc('created_at')
            ->limit(5)
            ->get();

        // Weekly activity (last 7 days placeholder)
        $weeklyActivity = collect(range(6, 0))->map(function ($daysAgo) use ($user) {
            $date = now()->subDays($daysAgo);
            $count = UserLessonProgress::where('user_id', $user->id)
                ->whereDate('completed_at', $date->toDateString())
                ->count();
            return [
                'date'    => $date->format('D'),
                'lessons' => $count,
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => [
                'user'            => [
                    'name'          => $user->name,
                    'role'          => $user->role,
                    'access_code'   => $user->access_code,
                    'device_count'  => $user->activeDevices()->count(),
                    'max_devices'   => $user->max_devices,
                ],
                'stats'           => [
                    'courses_completed' => $courseProgress->filter(fn($c) => $c['percentage'] === 100)->count(),
                    'total_courses'     => $courses->count(),
                    'lessons_completed' => count($completedIds),
                    'quiz_average'      => $quizAvg,
                    'quiz_attempts'     => $quizResults->count(),
                    'active_devices'    => $user->activeDevices()->count(),
                ],
                'course_progress' => $courseProgress,
                'recent_results'  => $recentResults,
                'weekly_activity' => $weeklyActivity,
            ],
        ]);
    }
}
