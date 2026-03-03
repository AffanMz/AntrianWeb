import { useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Services({ services, auth }) {

    console.log(auth);
    const [editing, setEditing] = useState(null);

    const { data, setData, post, put, reset, processing, errors } = useForm({
        name: '',
        code: ''
    });

    const submit = (e) => {
        e.preventDefault();

        if (editing) {
            put(`/services/${editing.id}`, {
                onSuccess: () => {
                    setEditing(null);
                    reset();
                }
            });
        } else {
            post('/services', {
                onSuccess: () => reset()
            });
        }
    };

    const editService = (service) => {
        setEditing(service);
        setData({
            name: service.name,
            code: service.code
        });
    };

    const deleteService = (id) => {
        if (confirm('Yakin hapus service ini?')) {
            router.delete(`/services/${id}`);
        }
    };

    const resetQueue = (id) => {
        if (confirm('Reset semua antrian service ini?')) {
            router.post(`/services/${id}/reset`);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">
                CRUD Service Antrian
            </h1>

            {/* FORM */}
            <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6">
                <div className="grid grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Nama Service"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="border p-2 rounded"
                    />

                    <input
                        type="text"
                        placeholder="Kode (A,B,C)"
                        value={data.code}
                        onChange={e => setData('code', e.target.value)}
                        className="border p-2 rounded"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                >
                    {editing ? 'Update Service' : 'Tambah Service'}
                </button>
            </form>

            {/* TABLE */}
            <div className="bg-white rounded shadow">
                <table className="w-full border">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-2 border">#</th>
                            <th className="p-2 border">Nama</th>
                            <th className="p-2 border">Kode</th>
                            <th className="p-2 border">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((service, index) => (
                            <tr key={service.id}>
                                <td className="p-2 border text-center">
                                    {index + 1}
                                </td>
                                <td className="p-2 border">
                                    {service.name}
                                </td>
                                <td className="p-2 border text-center">
                                    {service.code}
                                </td>
                                <td className="p-2 border text-center space-x-2">
                                    <button
                                        onClick={() => editService(service)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => resetQueue(service.id)}
                                        className="bg-purple-600 text-white px-3 py-1 rounded"
                                    >
                                        Reset
                                    </button>

                                    <button
                                        onClick={() => deleteService(service.id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Hapus
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {services.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center p-4">
                                    Belum ada service
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}