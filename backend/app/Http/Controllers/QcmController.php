<?php

namespace App\Http\Controllers;

use App\Models\Qcm;
use App\Models\QcmResult;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class QcmController extends Controller
{
    /**
     * GET /api/qcm
     */
    public function index(Request $request): JsonResponse
    {
        $query = Qcm::where('is_active', true)->withCount('questions');

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        $quizzes = $query->get();

        // Attach user's best score
        $user = $request->user();
        $quizzes->transform(function ($quiz) use ($user) {
            $best = QcmResult::where('user_id', $user->id)
                ->where('qcm_id', $quiz->id)
                ->max('percentage');
            $quiz->best_score  = $best;
            $quiz->attempts    = QcmResult::where('user_id', $user->id)->where('qcm_id', $quiz->id)->count();
            return $quiz;
        });

        return response()->json(['success' => true, 'data' => $quizzes]);
    }

    /**
     * GET /api/qcm/{id}
     */
    public function show(int $id): JsonResponse
    {
        $quiz = Qcm::where('is_active', true)
            ->with('questions')
            ->findOrFail($id);

        // Strip correct answers from questions for student
        $quiz->questions->transform(function ($q) {
            return [
                'id'       => $q->id,
                'question' => $q->question,
                'options'  => $q->options,
                'order'    => $q->order,
            ];
        });

        return response()->json(['success' => true, 'data' => $quiz]);
    }

    /**
     * POST /api/qcm/submit
     * Body: { qcm_id, answers: { question_id: answer_index } }
     */
    public function submit(Request $request): JsonResponse
    {
        $request->validate([
            'qcm_id'  => 'required|integer|exists:qcm,id',
            'answers' => 'required|array',
        ]);

        $quiz      = Qcm::with('questions')->findOrFail($request->qcm_id);
        $submitted = $request->answers;
        $score     = 0;
        $total     = $quiz->questions->count();
        $details   = [];

        foreach ($quiz->questions as $question) {
            $userAnswer    = $submitted[$question->id] ?? null;
            $correct       = $userAnswer == $question->answer;
            if ($correct) $score++;

            $details[$question->id] = [
                'your_answer'    => $userAnswer,
                'correct_answer' => $question->answer,
                'correct'        => $correct,
                'explanation'    => $question->explanation,
            ];
        }

        $percentage = $total > 0 ? round(($score / $total) * 100) : 0;

        $result = QcmResult::create([
            'user_id'    => $request->user()->id,
            'qcm_id'     => $quiz->id,
            'score'      => $score,
            'total'      => $total,
            'percentage' => $percentage,
            'answers'    => $details,
        ]);

        return response()->json([
            'success' => true,
            'data'    => [
                'score'      => $score,
                'total'      => $total,
                'percentage' => $percentage,
                'passed'     => $percentage >= 70,
                'details'    => $details,
                'result_id'  => $result->id,
            ],
        ]);
    }

    /**
     * GET /api/qcm/results
     */
    public function results(Request $request): JsonResponse
    {
        $results = QcmResult::where('user_id', $request->user()->id)
            ->with('qcm:id,title,category')
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['success' => true, 'data' => $results]);
    }
}
