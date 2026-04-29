<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // QCM quizzes
        Schema::create('qcm', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->nullable()->constrained()->onDelete('set null');
            $table->string('title');
            $table->string('category', 30);
            $table->integer('time_limit')->default(0); // seconds, 0 = no limit
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('qcm_questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('qcm_id')->constrained()->onDelete('cascade');
            $table->text('question');
            $table->json('options');      // ["A","B","C","D"]
            $table->integer('answer');    // index of correct option
            $table->text('explanation')->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        Schema::create('qcm_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('qcm_id')->constrained()->onDelete('cascade');
            $table->integer('score');
            $table->integer('total');
            $table->integer('percentage');
            $table->json('answers')->nullable();
            $table->timestamps();
        });

        // TP Exercises
        Schema::create('tp_exercises', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->nullable()->constrained()->onDelete('set null');
            $table->string('title');
            $table->string('category', 30);
            $table->enum('difficulty', ['easy', 'medium', 'hard'])->default('easy');
            $table->text('description');
            $table->json('steps')->nullable();
            $table->json('tags')->nullable();
            $table->string('starter_html')->nullable();
            $table->string('starter_css')->nullable();
            $table->string('starter_js')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tp_exercises');
        Schema::dropIfExists('qcm_results');
        Schema::dropIfExists('qcm_questions');
        Schema::dropIfExists('qcm');
    }
};
