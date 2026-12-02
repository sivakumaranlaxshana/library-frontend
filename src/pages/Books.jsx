import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getBooks, deleteBook } from "../api";
import { useAuth } from "../AuthContext";
import BookCard from "../components/BookCard";

function Books() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canManage =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  async function loadBooks() {
    try {
      setLoading(true);
      setError("");

      const data = await getBooks(token);

      setBooks(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadBooks();
    }
  }, [token]);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteBook(id, token);

      setBooks(
        books.filter((book) => book.id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  }

  const filteredBooks = books.filter((book) =>
    book.title
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">

      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h1 className="mb-0">
          Books
        </h1>

        {canManage && (
          <div className="d-flex gap-2">

            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/authors/add")
              }
            >
              Add Author
            </button>

            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/categories/add")
              }
            >
              Add Category
            </button>

          </div>
        )}

      </div>


      {/* Search */}

      <div className="mb-4">

        <input
          type="text"
          className="form-control"
          placeholder="Search books by title..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* Loading */}

      {loading && (
        <div className="text-center">

          <div className="spinner-border"></div>

        </div>
      )}


      {/* Error */}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}


      {/* No Books */}

      {!loading &&
        !error &&
        filteredBooks.length === 0 && (
          <div className="alert alert-info">
            No books found.
          </div>
        )}


      {/* Books */}

      <div className="row g-4">

        {filteredBooks.map((book) => (

          <div
            className="col-md-6 col-lg-4"
            key={book.id}
          >

            <BookCard
              book={book}
              onDelete={handleDelete}
            />

          </div>

        ))}

      </div>

    </div>
  );
}

export default Books;