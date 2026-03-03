<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Queue extends Model
{
    use HasFactory;

    protected $fillable = [
        'service_id',
        'queue_number',
        'counter_number',
        'status',
        'called_at'
    ];

    protected $casts = [
        'called_at' => 'datetime'
    ];

    // Relasi ke service
    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}