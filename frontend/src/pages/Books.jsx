    import { useState, useEffect } from "react";
    import axios from "axios";

    function Books() {
    const [books, setBooks] = useState([]);
    const [formData, setFormData] = useState({
        judul: "",
        penulis: "",
        stok: "",
    });

    const API_URL = "http://127.0.0.1:8000/api/books";

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
        const response = await axios.get(API_URL);
        setBooks(response.data);
        } catch (error) {
        console.error("Gagal mengambil data:", error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
        await axios.post(API_URL, formData);
        setFormData({ judul: "", penulis: "", stok: "" });
        fetchBooks();
        } catch (error) {
        console.error("Gagal menambah buku:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
        await axios.delete(`${API_URL}/${id}`);
        fetchBooks();
        } catch (error) {
        console.error("Gagal menghapus buku:", error);
        }
    };

    return (
        <div className="container mt-4">
        <h2 className="mb-3">Koleksi Buku</h2>

        <div className="card mb-4">
            <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-2">
                <div className="col">
                <input
                    type="text"
                    name="judul"
                    className="form-control"
                    placeholder="Judul Buku"
                    value={formData.judul}
                    onChange={handleChange}
                    required
                />
                </div>
                <div className="col">
                <input
                    type="text"
                    name="penulis"
                    className="form-control"
                    placeholder="Penulis"
                    value={formData.penulis}
                    onChange={handleChange}
                    required
                />
                </div>
                <div className="col">
                <input
                    type="number"
                    name="stok"
                    className="form-control"
                    placeholder="Stok"
                    value={formData.stok}
                    onChange={handleChange}
                    required
                />
                </div>
                <div className="col-auto">
                <button type="submit" className="btn btn-primary">
                    Tambah
                </button>
                </div>
            </form>
            </div>
        </div>

        <table className="table table-striped">
            <thead>
            <tr>
                <th>Judul</th>
                <th>Penulis</th>
                <th>Stok</th>
                <th>Aksi</th>
            </tr>
            </thead>
            <tbody>
            {books.map((book) => (
                <tr key={book.id}>
                <td>{book.judul}</td>
                <td>{book.penulis}</td>
                <td>{book.stok}</td>
                <td>
                    <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(book.id)}
                    >
                    Hapus
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    );
    }

    export default Books;