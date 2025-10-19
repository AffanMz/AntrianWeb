<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // kalau sales juga buat login
use Illuminate\Notifications\Notifiable;

class Sales extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'MASSALES';
    protected $primaryKey = 'ID_SALES';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'pass', 'ID_SALES', 'NM_SALES'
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
