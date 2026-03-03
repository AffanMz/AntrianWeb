import axios from "axios";
import { useState } from "react";

export default function DashboardPage({title, total}) {

  const [activePage, setActivePage] = useState("dashboard");
  const [nomor, setNomor] = useState("-");
  const [loket, setLoket] = useState("-");

  const showPage = (page) => {
    setActivePage(page);
  };


  const ambilAntrian = async () => {
    try {
      const res = await axios.post("/queue/take/1"); // lobby id 1
      alert("Nomor Antrian Anda: " + res.data.queue_number);
    } catch (err) {
      console.log(err);
    }
  };

  const panggil = async () => {
    await axios.post("/admin/call");
  };

  const panggilUlang = async () => {
    await axios.post("/admin/recall");
  };

  const selesai = async () => {
    await axios.post("/admin/done");
  };

  return (
    <div>
      <div className="nav">
        <button onClick={() => showPage("dashboard")}>Dashboard</button>
        <button onClick={() => showPage("display")}>Display</button>
        <button onClick={() => showPage("customer")}>Customer</button>
        <button onClick={() => showPage("admin")}>Admin</button>
      </div>

      {activePage === "dashboard" && (
        <section>
          <h1>Dashboard Loby Antrian</h1>
          <div className="card">
            <h2>Total Antrian Hari Ini</h2>
            <div style={{ fontSize: "50px", textAlign: "center", color: "orange" }}>
              {total}
            </div>
          </div>
        </section>
      )}

      {activePage === "display" && (
        <section>
          <h1>Nomor Antrian Saat Ini</h1>
          <div style={{ fontSize: "80px" }}>A-{nomor}</div>
          <div>Loket {loket}</div>
        </section>
      )}

      {activePage === "customer" && (
        <section>
          <h1>Ambil Nomor Antrian</h1>
          <button onClick={ambilAntrian}>
            Ambil Antrian
          </button>
        </section>
      )}

      {activePage === "admin" && (
        <section>
          <h1>Panel Admin Loket</h1>
          <button onClick={panggil}>Panggil Antrian</button>
          <br />
          <button onClick={panggilUlang}>Panggil Ulang</button>
          <br />
          <button onClick={selesai}>Selesaikan</button>
        </section>
      )}

    </div>
  );
}