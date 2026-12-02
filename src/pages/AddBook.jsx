import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  addBook,
  getAuthors,
  getCategories,
} from "../api";

import { useAuth } from "../AuthContext";

function AddBook() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    title: "",
    price: "",
    available: true,
    author_id: "",
    category_id: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canManageBooks =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  useEffect(() => {
    if (!canManageBooks) {
      navigate("/books");
      return;
    }

    async function loadData() {
      try {
        const [authorData, categoryData] =
          await Promise.all([
            getAuthors(),
            getCategories(),
          ]);

        setAuthors(authorData);
        setCategories(categoryData);
      } catch (error) {
        setError(error.message);
      }
    }

    loadData();
  }, [canManageBooks, navigate]);

  function handleChange(event) {
    const { name, value, type, checked } =
      event.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox" ? checked : value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const bookData = {
        title: form.title,
        price: Number(form.price),
        available: form.available,
        author_id: Number(form.author_id),
        category_id: Number(form.category_id),
      };

      await addBook(bookData, token);

      navigate("/books");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (!canManageBooks) {
    return null;
  }

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow">

            <div className="card-body p-4">

              <h2 className="mb-4">
                Add New Book
              </h2>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                {/* Book Title */}
                <div className="mb-3">
                  <label className="form-label">
                    Book Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Price */}
                <div className="mb-3">
                  <label className="form-label">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                {/* Author ID */}
                <div className="mb-3">

                  <label className="form-label">
                    Author ID
                  </label>

                  <select
                    name="author_id"
                    className="form-select"
                    value={form.author_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Author ID
                    </option>

                    {authors.map((author) => (
                      <option
                        key={author.id}
                        value={author.id}
                      >
                        {author.id}
                      </option>
                    ))}
                  </select>

                </div>

                {/* Category ID */}
                <div className="mb-3">

                  <label className="form-label">
                    Category ID
                  </label>

                  <select
                    name="category_id"
                    className="form-select"
                    value={form.category_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Category ID
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.id}
                      </option>
                    ))}
                  </select>

                </div>

                {/* Available */}
                <div className="form-check mb-4">

                  <input
                    type="checkbox"
                    name="available"
                    className="form-check-input"
                    checked={form.available}
                    onChange={handleChange}
                    id="available"
                  />

                  <label
                    className="form-check-label"
                    htmlFor="available"
                  >
                    Available
                  </label>

                </div>

                {/* Buttons */}
                <div className="d-flex gap-2">

                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                  >
                    {loading
                      ? "Adding..."
                      : "Add Book"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      navigate("/books")
                    }
                  >
                    Cancel
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddBook;