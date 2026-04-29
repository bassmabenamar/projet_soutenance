<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SessionDevice extends Model
{
    protected $fillable = [
        'user_id', 'device_id', 'device_name',
        'ip_address', 'user_agent', 'token',
        'last_active_at', 'is_active',
    ];

    protected $casts = [
        'is_active'      => 'boolean',
        'last_active_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
