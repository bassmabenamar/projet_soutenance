<?php

namespace App\Http\Controllers;

use App\Models\TpExercise;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TpController extends Controller
{
    /**
     * GET /api/tp
     */
    public function index(Request $request): JsonResponse
    {
        $query = TpExercise::where('is_active', true);

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }
        if ($request->has('difficulty')) {
            $query->where('difficulty', $request->difficulty);
        }

        $exercises = $query->orderBy('category')->orderBy('difficulty')->get();

        return response()->json(['success' => true, 'data' => $exercises]);
    }

    /**
     * GET /api/tp/{id}
     */
    public function show(int $id): JsonResponse
    {
        $exercise = TpExercise::where('is_active', true)->findOrFail($id);
        return response()->json(['success' => true, 'data' => $exercise]);
    }
}
