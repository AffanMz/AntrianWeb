<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        \App\Models\Sales::factory(5)->create();
        \App\Models\Pelanggan::factory(10)->create();
        \App\Models\KategoriBarang::factory(5)->create();
        \App\Models\Barang::factory(20)->create();
        \App\Models\Gudang::factory(3)->create();
        \App\Models\OrderHeader::factory(10)->create()->each(function($order) {
            \App\Models\OrderDetail::factory(3)->create([
                'id_order' => $order->id_order
            ]);
        });
    }
}
