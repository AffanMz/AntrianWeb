<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class SalesFactory extends Factory
{
    public function definition(): array
    {
        return [
            'kode_sales' => 'SLS' . fake()->unique()->numberBetween(100, 999),
            'nama_sales' => $this->faker->name(),
            'username' => $this->faker->unique()->userName(),
            'password' => bcrypt('password'),
            'email' => $this->faker->unique()->safeEmail(),
            'no_hp' => $this->faker->phoneNumber(),
        ];
    }
}