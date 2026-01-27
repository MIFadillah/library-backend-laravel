<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    // GET: Ambil semua buku
    public function index()
    {
        return response()->json(Book::all(), 200);
    }

    // POST: Tambah buku baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul'   => 'required|string',
            'penulis' => 'required|string',
            'stok'    => 'required|integer|min:0',
        ]);
        $book = Book::create($validated);
        return response()->json($book, 201);
    }
    // DELETE: Hapus buku
    public function destroy($id)
    {
        $book = Book::find($id);
        if (!$book) {
            return response()->json(['message' => 'Book not found'], 404);
        }
        $book->delete();
        return response()->json(['message' => 'Book deleted'], 200);
    }
}
