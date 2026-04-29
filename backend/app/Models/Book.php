<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'title', 'description', 'category',
        'file_url', 'cover_color', 'pages', 'file_size', 'is_active',
    ];

    protected $casts = ['is_active' => 'boolean'];
}
