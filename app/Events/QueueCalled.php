<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class QueueCalled implements ShouldBroadcast
{
    public $queue;

    public function __construct($queue)
    {
        $this->queue = $queue;
    }

    public function broadcastOn()
    {
        return new PrivateChannel('service.' . $this->queue->service_id);
    }
}