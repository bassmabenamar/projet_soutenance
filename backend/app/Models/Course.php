<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'language',
        'color', 'icon', 'order', 'lesson_count',
        'exercise_count', 'duration_hours', 'is_active',
    ];

    protected $casts = ['is_active' => 'boolean'];

    public function lessons()
    {
        return $this->hasMany(Lesson::class)->orderBy('order');
    }

    public function qcm()
    {
        return $this->hasMany(Qcm::class);
    }

    public function tpExercises()
    {
        return $this->hasMany(TpExercise::class);
    }
}
