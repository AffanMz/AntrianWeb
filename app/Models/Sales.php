<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // kalau sales juga buat login
use Illuminate\Notifications\Notifiable;

class Sales extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'sales';
    protected $primaryKey = 'kode_sales';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'name',
        'email',
        'password',
        'role'
    ];

    public function isSuperAdmin()
    {
        return $this->role === 'superadmin';
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function isDisplay()
    {
        return $this->role === 'display';
    }

    public function isCustomer()
    {
        return $this->role === 'customer';
    }

    // protected $hidden = [
    //     'pass',
    // ];

    // // relasi contoh: sales punya banyak order
    // public function orders()
    // {
    //     return $this->hasMany(OrderHeader::class, 'kode_sales', 'kode_sales');
    // }
}
