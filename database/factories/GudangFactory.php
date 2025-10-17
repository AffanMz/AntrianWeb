<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class GudangFactory extends Factory
{
    public function definition(): array
    {
        return [
            'kode_gudang' => 'GDG' . fake()->unique()->numberBetween(100, 999),
            'nama_gudang' => 'Gudang ' . $this->faker->city(),
            'lokasi' => $this->faker->address(),
        ];
    }
}
