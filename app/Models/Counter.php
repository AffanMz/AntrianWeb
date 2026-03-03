<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Counter extends Model
{
    protected $fillable = ['lobby_id', 'name', 'is_active'];

    public function lobby()
    {
        return $this->belongsTo(Lobby::class);
    }
}