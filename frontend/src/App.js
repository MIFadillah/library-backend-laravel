import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books"; 

function App() {
  return (
    <div>
      {/* Navigasi */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Perpustakaan Kita</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Dashboard</Link>
            <Link className="nav-link" to="/books">Koleksi Buku</Link>
          </div>
        </div>
      </nav>

      {/* Area Konten */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/books" element={<Books />} /> {/* ✅ FIX */}
        </Routes>
      </div>
    </div>
  );
}

export default App;