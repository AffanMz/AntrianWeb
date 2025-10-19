<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Symfony\Component\Process\Process;

class ServeWithNgrok extends Command
{
    protected $signature = 'serve:ngrok {port=8000}';
    protected $description = 'Run npm run build, serve Laravel with Ngrok, and update APP_URL automatically';

    public function handle()
    {
        $port = $this->argument('port');

        // Jalankan npm run build
        // $this->info("Building assets with npm run build...");
        // $buildProcess = new Process(["npm", "run", "build"]);
        // $buildProcess->setTimeout(null);
        // $buildProcess->run(function ($type, $buffer) {
        //     echo $buffer;
        // });

        // if (!$buildProcess->isSuccessful()) {
        //     $this->error("npm run build failed.");
        //     return;
        // }

        // Start Laravel
        $this->info("Starting Laravel server on port {$port}...");
        $laravelProcess = new Process(["php", "artisan", "serve", "--port={$port}"]);
        $laravelProcess->setTimeout(null);
        $laravelProcess->start();

        sleep(2);

        // Start Ngrok
        $this->info("Starting Ngrok...");
        $ngrokProcess = new Process(["ngrok", "http", $port, "--log=stdout"]);
        $ngrokProcess->setTimeout(null);
        $ngrokProcess->start();

        $publicUrl = null;
        foreach ($ngrokProcess as $type => $data) {
            if (preg_match('/https:\/\/[a-z0-9\-]+\.ngrok-free\.app/', $data, $matches)) {
                $publicUrl = $matches[0];
                break;
            }
        }

        if (!$publicUrl) {
            $this->error("Failed to get Ngrok URL.");
            return;
        }

        // Update APP_URL
        $this->updateEnv(['APP_URL' => $publicUrl]);
        $this->call('config:clear');

        $this->info("APP_URL updated to {$publicUrl}");
        $this->info("Laravel: http://127.0.0.1:{$port}");
        $this->info("Ngrok : {$publicUrl}");

        $laravelProcess->wait();
        $ngrokProcess->wait();
    }

    /**
     * Update .env file values
     */
    private function updateEnv(array $data)
    {
        $envPath = base_path('.env');
        $envContent = file_get_contents($envPath);

        foreach ($data as $key => $value) {
            $pattern = "/^{$key}=.*/m";
            if (preg_match($pattern, $envContent)) {
                $envContent = preg_replace($pattern, "{$key}={$value}", $envContent);
            } else {
                $envContent .= "\n{$key}={$value}";
            }
        }

        file_put_contents($envPath, $envContent);
    }
}