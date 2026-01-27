import { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const [bookCount, setBookCount] = useState(0);

  useEffect(() => {
    // Mengambil data dari Backend Laravel
    axios.get("http://127.0.0.1:8000/api/books")
      .then(res => setBookCount(res.data.length))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-12">
          <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
            <div className="container-fluid py-5">
              <h1 className="display-5 fw-bold">Selamat Datang di E-Library</h1>
              <p className="col-md-8 fs-4">Kelola koleksi buku Anda dengan mudah dan cepat melalui sistem terintegrasi ini.</p>
              <button className="btn btn-primary btn-lg" type="button">Lihat Koleksi</button>
            </div>
          </div>
        </div>
      </div>

      <div className="row text-center">
        <div className="col-md-4">
          <div className="card border-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Buku</h5>
              <p className="card-text display-6">{bookCount}</p>
            </div>
          </div>
        </div>
        {/* Anda bisa menambah card lain seperti 'Buku Dipinjam' atau 'Anggota' di sini */}
      </div>
    </div>
  );
};

export default Dashboard;