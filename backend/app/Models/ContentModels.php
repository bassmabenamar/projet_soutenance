<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Qcm extends Model
{
    protected $table = 'qcm';
    protected $fillable = ['course_id', 'title', 'category', 'time_limit', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];

    public function questions() { return $this->hasMany(QcmQuestion::class)->orderBy('order'); }
    public function course()    { return $this->belongsTo(Course::class); }
    public function results()   { return $this->hasMany(QcmResult::class); }
}

class QcmQuestion extends Model
{
    protected $fillable = ['qcm_id', 'question', 'options', 'answer', 'explanation', 'order'];
    protected $casts    = ['options' => 'array', 'answer' => 'integer'];

    public function qcm() { return $this->belongsTo(Qcm::class); }
}

class QcmResult extends Model
{
    protected $fillable = ['user_id', 'qcm_id', 'score', 'total', 'percentage', 'answers'];
    protected $casts    = ['answers' => 'array'];

    public function user() { return $this->belongsTo(User::class); }
    public function qcm()  { return $this->belongsTo(Qcm::class); }
}

class TpExercise extends Model
{
    protected $fillable = [
        'course_id', 'title', 'category', 'difficulty',
        'description', 'steps', 'tags',
        'starter_html', 'starter_css', 'starter_js', 'is_active',
    ];
    protected $casts = [
        'steps'     => 'array',
        'tags'      => 'array',
        'is_active' => 'boolean',
    ];

    public function course() { return $this->belongsTo(Course::class); }
}

class UserLessonProgress extends Model
{
    protected $fillable = ['user_id', 'lesson_id', 'completed', 'completed_at'];
    protected $casts    = ['completed' => 'boolean', 'completed_at' => 'datetime'];

    public function user()   { return $this->belongsTo(User::class); }
    public function lesson() { return $this->belongsTo(Lesson::class); }
}
