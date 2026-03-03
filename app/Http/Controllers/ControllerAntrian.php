<?php

namespace App\Http\Controllers;

use App\Models\Lobby;
use App\Http\Controllers\Controller;
use App\Models\Queue;
use App\Events\QueueCalled;
use Illuminate\Http\Request;


class ControllerAntrian extends Controller
{
    public function takeAntrian($lobbyId)
    {

        return "Jalan";

        // $lobby = Lobby::findOrFail($lobbyId);

        // $lastQueue = Queue::where('lobby_id', $lobbyId)
        //     ->whereDate('created_at', today())
        //     ->latest()
        //     ->first();

        // $number = 1;

        // if ($lastQueue) {
        //     $number = intval(substr($lastQueue->queue_number, 1)) + 1;
        // }

        // $queueNumber = $lobby->code . str_pad($number, 3, '0', STR_PAD_LEFT);

        // $queue = Queue::create([
        //     'lobby_id' => $lobbyId,
        //     'queue_number' => $queueNumber
        // ]);

        // return view('ticket', compact('queue'));
    }

    public function callAntrian()
    {
        $admin = auth("sales")->user();
        $counter = $admin->counter;

        $queue = Queue::where('lobby_id', $counter->lobby_id)
            ->where('status', 'waiting')
            ->oldest()
            ->first();

        if (!$queue) return back();

        $queue->update([
            'status' => 'called',
            'counter_id' => $counter->id,
            'called_at' => now()
        ]);

        broadcast(new QueueCalled($queue, $counter));

        return back();
    }

    public function recallAntrian()
    {
        $admin = auth("sales")->user();

        $queue = Queue::where('counter_id', $admin->counter_id)
            ->where('status', 'called')
            ->latest()
            ->first();

        if ($queue) {
            broadcast(new QueueCalled($queue, $admin->counter));
        }

        return back();
    }

    public function done()
    {
        $admin = auth("sales")->user();

        $queue = Queue::where('counter_id', $admin->counter_id)
            ->where('status', 'called')
            ->latest()
            ->first();

        if ($queue) {
            $queue->update(['status' => 'done']);
        }

        return back();
    }
}
