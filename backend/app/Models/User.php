<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens,HasFactory;

    protected $fillable = [
        'name', 'email', 'access_code', 'role',
        'is_active', 'device_count', 'max_devices',
        'code_expires_at', 'progress',
    ];

    protected $hidden = ['remember_token'];

    protected $casts = [
        'is_active'       => 'boolean',
        'code_expires_at' => 'datetime',
        'progress'        => 'array',
    ];

    // ── Relations ──────────────────────────────────────────
    public function sessionDevices()
    {
        return $this->hasMany(SessionDevice::class);
    }

    public function activeDevices()
    {
        return $this->hasMany(SessionDevice::class)->where('is_active', true);
    }

    public function qcmResults()
    {
        return $this->hasMany(QcmResult::class);
    }

    public function lessonProgress()
    {
        return $this->hasMany(UserLessonProgress::class);
    }

    // ── Helpers ──────────────────────────────────────────
    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function isExpired(): bool
    {
        return $this->code_expires_at && $this->code_expires_at->isPast();
    }

    public function activeDeviceCount(): int
    {
        return $this->activeDevices()->count();
    }

    public function canAddDevice(string $deviceId): bool
    {
        // Allow if this device is already registered
        if ($this->sessionDevices()->where('device_id', $deviceId)->exists()) {
            return true;
        }
        return $this->activeDeviceCount() < $this->max_devices;
    }
}
