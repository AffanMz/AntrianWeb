<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // kalau sales juga buat login
use Illuminate\Notifications\Notifiable;

class Sales extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'masuser';
    protected $primaryKey = 'namauser';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'pass', 'namauser'
    ];

    protected $hidden = [
        'pass',
    ];

    // // relasi contoh: sales punya banyak order
    // public function orders()
    // {
    //     return $this->hasMany(OrderHeader::class, 'kode_sales', 'kode_sales');
    // }
}
