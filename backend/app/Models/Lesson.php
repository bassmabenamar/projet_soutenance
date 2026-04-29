<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $fillable = ['course_id', 'title', 'content', 'order', 'duration_minutes', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function course() { return $this->belongsTo(Course::class); }
    public function progress() { return $this->hasMany(UserLessonProgress::class); }
}
