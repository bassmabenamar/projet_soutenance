<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\SessionDevice;
use App\Models\Course;
use App\Models\Book;
use App\Models\QcmResult;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    /**
     * GET /api/admin/stats
     */
    public function stats(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => [
                'total_students'  => User::where('role', 'student')->count(),
                'active_codes'    => User::where('role', 'student')->where('is_active', true)->count(),
                'total_books'     => Book::where('is_active', true)->count(),
                'active_sessions' => SessionDevice::where('is_active', true)->count(),
                'total_quizzes'   => QcmResult::count(),
                'quiz_average'    => round(QcmResult::avg('percentage') ?? 0),
            ],
        ]);
    }

    /**
     * GET /api/admin/users
     */
    public function users(Request $request): JsonResponse
    {
        $users = User::where('role', 'student')
            ->withCount(['activeDevices as active_device_count'])
            ->orderByDesc('created_at')
            ->paginate(20);

        return response()->json(['success' => true, 'data' => $users]);
    }

    /**
     * POST /api/admin/codes  — generate a new access code
     */
    public function generateCode(Request $request): JsonResponse
    {
        $request->validate([
            'name'        => 'required|string|max:100',
            'max_devices' => 'integer|min:1|max:10',
            'expires_at'  => 'nullable|date',
        ]);

        // Generate unique code
        do {
            $code = 'CB-' . strtoupper(Str::random(4)) . '-' . strtoupper(Str::random(4));
        } while (User::where('access_code', $code)->exists());

        $user = User::create([
            'name'           => $request->name,
            'access_code'    => $code,
            'role'           => 'student',
            'is_active'      => true,
            'max_devices'    => $request->input('max_devices', 3),
            'code_expires_at' => $request->expires_at,
        ]);

        return response()->json(['success' => true, 'data' => $user], 201);
    }

    /**
     * PATCH /api/admin/codes/{id}/revoke
     */
    public function revokeCode(int $id): JsonResponse
    {
        $user = User::findOrFail($id);
        $user->update(['is_active' => false]);
        SessionDevice::where('user_id', $id)->update(['is_active' => false]);

        return response()->json(['success' => true, 'message' => 'Code revoked.']);
    }

    /**
     * DELETE /api/admin/devices/{deviceId}  — force remove a device
     */
    public function removeDevice(int $deviceId): JsonResponse
    {
        $device = SessionDevice::findOrFail($deviceId);
        $user   = User::find($device->user_id);
        $device->update(['is_active' => false]);

        if ($user) {
            $user->device_count = $user->activeDevices()->count();
            $user->save();
        }

        return response()->json(['success' => true, 'message' => 'Device removed.']);
    }

    /**
     * GET /api/admin/analytics
     */
    public function analytics(): JsonResponse
    {
        $quizByCategory = QcmResult::selectRaw('qcm.category, AVG(qcm_results.percentage) as avg_score, COUNT(*) as attempts')
            ->join('qcm', 'qcm.id', '=', 'qcm_results.qcm_id')
            ->groupBy('qcm.category')
            ->get();

        return response()->json([
            'success' => true,
            'data'    => [
                'quiz_by_category' => $quizByCategory,
                'new_users_today'  => User::whereDate('created_at', today())->count(),
                'active_now'       => SessionDevice::where('last_active_at', '>=', now()->subMinutes(15))->count(),
            ],
        ]);
    }
}
