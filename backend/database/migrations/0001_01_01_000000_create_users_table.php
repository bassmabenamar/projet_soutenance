<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->nullable()->unique();
            $table->string('access_code', 32)->unique();
            $table->enum('role', ['student', 'admin'])->default('student');
            $table->boolean('is_active')->default(true);
            $table->integer('device_count')->default(0);
            $table->integer('max_devices')->default(3);
            $table->timestamp('code_expires_at')->nullable();
            $table->json('progress')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
