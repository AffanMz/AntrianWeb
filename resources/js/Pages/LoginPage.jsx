import { useState } from "react";
import { router, usePage} from "@inertiajs/react";

export default function LoginPage({ title }) {
    const { errors } = usePage().props;
  const [values, setValues] = useState({ kode_sales: "", password: "" });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.post("/login", values);
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-2">
        <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-lg w-96">
            <h1 className="text-xl mb-4 text-center">{title}</h1>
            <input
            type="text"
            name="kode_sales"
            placeholder="Masukkan Kode Sales"
            value={values.kode_sales}
            onChange={handleChange}
            className="border border-gray-300 w-full mb-2 p-2 rounded-lg"
            required
            />
            <input
            type="password"
            name="password"
            placeholder="Masukkan Password"
            value={values.password}
            onChange={handleChange}
            className="border border-gray-300 w-full mb-2 p-2 rounded-lg"
            required
            />
            {
                errors.kode_sales && <div className="text-red-500 text-sm py-2">{errors.kode_sales}</div>
            }
            <button type="submit" className="w-full bg-blue-500 text-white p-2 mt-2 rounded">
            Masuk
            </button>
        </form>
    </div>
  );
}