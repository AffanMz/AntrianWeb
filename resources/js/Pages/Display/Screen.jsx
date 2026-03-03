import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Screen() {

    console.log(window.Laravel?.user);
    const { service, currentQueue } = usePage().props;
    const [queue, setQueue] = useState(currentQueue);

    useEffect(() => {

        window.Echo.private(`service.${service.id}`)
            .listen('QueueUpdated', (e) => {
                setQueue(e.queue);
            });

    }, []);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
            
            <h1 className="text-4xl mb-8">
                Display Antrian - {service.name}
            </h1>

            {queue ? (
                <>
                    <div className="text-7xl font-bold mb-4">
                        {queue.queue_number}
                    </div>

                    <div className="text-3xl">
                        Loket {queue.counter_number}
                    </div>
                </>
            ) : (
                <div className="text-3xl">
                    Belum ada antrian dipanggil
                </div>
            )}

        </div>
    );
}