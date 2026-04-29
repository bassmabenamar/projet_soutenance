<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\SessionDevice;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    /**
     * POST /api/login
     * Body: { access_code, device_id, device_name? }
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'access_code' => 'required|string|max:32',
            'device_id'   => 'required|string|max:64',
        ]);

        $code     = strtoupper(trim($request->access_code));
        $deviceId = $request->device_id;

        // 1. Find user by access_code
        $user = User::where('access_code', $code)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid access code. Please check the code inside your notebook.',
                'error'   => 'INVALID_CODE',
            ], 401);
        }

        // 2. Check active status
        if (!$user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'This access code has been deactivated. Contact support.',
                'error'   => 'CODE_INACTIVE',
            ], 403);
        }

        // 3. Check expiry
        if ($user->isExpired()) {
            return response()->json([
                'success' => false,
                'message' => 'This access code has expired. Please renew your subscription.',
                'error'   => 'CODE_EXPIRED',
            ], 403);
        }

        // 4. Check if this device is already registered (returning device)
        $existingDevice = SessionDevice::where('user_id', $user->id)
            ->where('device_id', $deviceId)
            ->first();

        if (!$existingDevice) {
            // New device — check device limit
            $activeDeviceCount = $user->activeDevices()->count();

            if ($activeDeviceCount >= $user->max_devices) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maximum authorized devices reached. This code is limited to ' . $user->max_devices . ' active sessions.',
                    'error'   => 'DEVICE_LIMIT',
                    'data'    => [
                        'active_devices' => $activeDeviceCount,
                        'max_devices'    => $user->max_devices,
                    ],
                ], 403);
            }
        }

        // 5. Revoke old tokens for this device
        $user->tokens()->where('name', 'device_' . $deviceId)->delete();

        // 6. Create new Sanctum token
        $token = $user->createToken('device_' . $deviceId)->plainTextToken;

        // 7. Upsert device record
        SessionDevice::updateOrCreate(
            ['user_id' => $user->id, 'device_id' => $deviceId],
            [
                'device_name'    => $request->input('device_name', 'Unknown Device'),
                'ip_address'     => $request->ip(),
                'user_agent'     => substr($request->userAgent() ?? '', 0, 255),
                'token'          => substr($token, 0, 80),
                'last_active_at' => now(),
                'is_active'      => true,
            ]
        );

        // 8. Update device_count
        $user->device_count = $user->activeDevices()->count();
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Access granted. Welcome to CodeBook Academy!',
            'data'    => [
                'token'       => $token,
                'user'        => [
                    'id'            => $user->id,
                    'name'          => $user->name,
                    'role'          => $user->role,
                    'access_code'   => $user->access_code,
                    'device_count'  => $user->device_count,
                    'max_devices'   => $user->max_devices,
                ],
            ],
        ]);
    }

    /**
     * POST /api/logout
     */
    public function logout(Request $request): JsonResponse
    {
        $user     = $request->user();
        $deviceId = $request->input('device_id');

        if ($deviceId) {
            SessionDevice::where('user_id', $user->id)
                ->where('device_id', $deviceId)
                ->update(['is_active' => false]);
        }

        $request->user()->currentAccessToken()->delete();

        $user->device_count = $user->activeDevices()->count();
        $user->save();

        return response()->json(['success' => true, 'message' => 'Logged out successfully.']);
    }

    /**
     * GET /api/me
     */
    public function me(Request $request): JsonResponse
    {
        $user    = $request->user();
        $devices = $user->activeDevices()->select('device_id', 'device_name', 'last_active_at')->get();

        return response()->json([
            'success' => true,
            'data'    => [
                'id'             => $user->id,
                'name'           => $user->name,
                'role'           => $user->role,
                'access_code'    => $user->access_code,
                'device_count'   => $user->activeDevices()->count(),
                'max_devices'    => $user->max_devices,
                'devices'        => $devices,
                'progress'       => $user->progress ?? [],
            ],
        ]);
    }
}
