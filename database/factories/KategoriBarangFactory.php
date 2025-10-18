<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class KategoriBarangFactory extends Factory
{
    public function definition(): array
    {
        return [
            'kode_kategori' => 'KTG' . fake()->unique()->numberBetween(100, 999),
            'nama_kategori' => $this->faker->word(),
        ];
    }
}
