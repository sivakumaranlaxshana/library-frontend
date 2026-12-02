import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { addCategory } from "../api";
import { useAuth } from "../AuthContext";

function AddCategory() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canManage =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  if (!token) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Please login first.
        </div>
      </div>
    );
  }

  if (!canManage) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          You do not have permission to add a category.
        </div>
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await addCategory(
        {
          name: name,
          description: description,
        },
        token
      );

      navigate("/categories");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-body p-4">

              <h2 className="mb-4">
                Add Category
              </h2>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">

                  <label className="form-label">
                    Category Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(event) =>
                      setName(event.target.value)
                    }
                    placeholder="Enter category name"
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="4"
                    value={description}
                    onChange={(event) =>
                      setDescription(
                        event.target.value
                      )
                    }
                    placeholder="Enter category description"
                    required
                  />

                </div>

                <div className="d-flex gap-2">

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading
                      ? "Adding..."
                      : "Add Category"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      navigate("/categories")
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

export default AddCategory;