import { router } from '@inertiajs/react';

export default function SelectService({ services }) {

    return (
        <div className="p-6 text-center">
            <h1 className="text-2xl font-bold mb-8">
                Pilih Layanan
            </h1>

            <div className="grid grid-cols-2 gap-4">
                {services.map(service => (
                    <button
                        key={service.id}
                        onClick={() => router.visit(`/customer/${service.id}`)}
                        className="bg-green-600 text-white p-6 rounded text-xl hover:bg-green-700"
                    >
                        {service.name}
                    </button>
                ))}
            </div>
        </div>
    );
}