<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookController;

// Route sederhana untuk test user (bawaan Laravel, opsional)
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// --- TAMBAHKAN KODE INI ---
// Group route untuk buku
Route::prefix('books')->group(function () {
    Route::get('/', [BookController::class, 'index']);      // Ambil data
    Route::post('/', [BookController::class, 'store']);     // Simpan data
    Route::delete('/{id}', [BookController::class, 'destroy']); // Hapus data
});
