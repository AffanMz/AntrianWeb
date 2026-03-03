<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name');         // Nama layanan
            $table->string('code', 5);      // Prefix antrian (A, B, C)
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });


        Schema::create('queues', function (Blueprint $table) {
            $table->id();
            $table->foreignId('service_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->string('queue_number'); // A001
            $table->integer('counter_number')->nullable(); // Loket 1,2,3,4
            $table->enum('status', ['waiting','called','done'])
                ->default('waiting');
            $table->timestamp('called_at')->nullable();
            $table->timestamps();
        });


        // Schema::create('lobbies', function (Blueprint $table) {
        //     $table->id();
        //     $table->string('name'); // contoh: Layanan Umum
        //     $table->string('code')->unique(); // contoh: A
        //     $table->boolean('is_active')->default(true);
        //     $table->timestamps();
        // });

        // Schema::create('counters', function (Blueprint $table) {
        //     $table->id();
        //     $table->foreignId('lobby_id')->constrained()->cascadeOnDelete();
        //     $table->string('name'); // Loket 1
        //     $table->boolean('is_active')->default(true);
        //     $table->timestamps();
        // });

        // Schema::create('queues', function (Blueprint $table) {
        //     $table->id();
        //     $table->foreignId('lobby_id')->constrained()->cascadeOnDelete();
        //     $table->foreignId('counter_id')->nullable()->constrained()->nullOnDelete();
        //     $table->string('queue_number'); // A001
        //     $table->enum('status', ['waiting', 'called', 'done'])->default('waiting');
        //     $table->timestamp('called_at')->nullable();
        //     $table->timestamps();
        // });

        // $table->enum('role', ['superadmin', 'admin'])->default('admin');
        // $table->foreignId('counter_id')->nullable()->constrained()->nullOnDelete();

        // Schema::create('users', function (Blueprint $table) {
        //     $table->id();
        //     $table->string('name');
        //     $table->string('email')->unique();
        //     $table->timestamp('email_verified_at')->nullable();
        //     $table->string('password');
        //     $table->rememberToken();
        //     $table->timestamps();
        // });

        // Schema::create('password_reset_tokens', function (Blueprint $table) {
        //     $table->string('email')->primary();
        //     $table->string('token');
        //     $table->timestamp('created_at')->nullable();
        // });

        // Schema::create('sessions', function (Blueprint $table) {
        //     $table->string('id')->primary();
        //     $table->foreignId('user_id')->nullable()->index();
        //     $table->string('ip_address', 45)->nullable();
        //     $table->text('user_agent')->nullable();
        //     $table->longText('payload');
        //     $table->integer('last_activity')->index();
        // });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Schema::dropIfExists('users');
        // Schema::dropIfExists('password_reset_tokens');
        // Schema::dropIfExists('sessions');
    }
};
