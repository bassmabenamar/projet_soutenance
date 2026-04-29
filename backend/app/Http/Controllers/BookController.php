<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BookController extends Controller
{
    /**
     * GET /api/books
     */
    public function index(Request $request): JsonResponse
    {
        $query = Book::where('is_active', true);

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $books = $query->orderBy('category')->orderBy('title')->get();

        return response()->json(['success' => true, 'data' => $books]);
    }

    /**
     * POST /api/books  (admin only)
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title'    => 'required|string|max:255',
            'category' => 'required|string|in:html,css,bootstrap,javascript,general',
        ]);

        $book = Book::create($request->only([
            'title', 'description', 'category',
            'file_url', 'cover_color', 'pages', 'file_size',
        ]));

        return response()->json(['success' => true, 'data' => $book], 201);
    }

    /**
     * DELETE /api/books/{id}  (admin only)
     */
    public function destroy(int $id): JsonResponse
    {
        Book::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'Book deleted.']);
    }
}
