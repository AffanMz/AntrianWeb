import axios from "axios";
import { useState } from "react";
import { router, usePage} from "@inertiajs/react";


export default function LoginPage() {

  const { errors } = usePage().props;
  const [values, setValues] = useState({ kode_sales: "", password: "" });
//   const [processing, setProcessing] = useState({ kode_sales: "", password: "" });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("/login", values);
  };

  const [activePage, setActivePage] = useState("login");

  return (
    <div>
        <section>
          <div className="card">
            <h1>Login Admin</h1>
            <form onSubmit={handleSubmit} className="">
                <input
                type="email"
                name="kode_sales"
                placeholder="Masukkan Email"
                value={values.kode_sales}
                onChange={handleChange}
                className=""
                required
                />
                <input
                type="password"
                name="password"
                placeholder="Masukkan Password"
                value={values.password}
                onChange={handleChange}
                className=""
                required
                />
                {
                    errors.kode_sales && <div className="text-red-500 text-sm py-2">{errors.kode_sales}</div>
                }
                <button
                    type="submit"
                    // disabled={processing}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    {/* {processing ? 'Loading...' : 'Login'} */}
                    Login
                </button>
            </form>
          </div>
        </section>
    </div>
  );
}