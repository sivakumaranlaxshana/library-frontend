import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCategories,
  updateCategory,
  deleteCategory,
} from "../api";

import { useAuth } from "../AuthContext";

function Categories() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] =
    useState("");

  const canManage =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const data = await getCategories(token);

      setCategories(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadCategories();
    }
  }, [token]);

  function handleEdit(category) {
    setEditingId(category.id);
    setEditName(category.name);
    setEditDescription(
      category.description || ""
    );
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditName("");
    setEditDescription("");
  }

  async function handleUpdate(id) {
    try {
      setError("");

      await updateCategory(
        id,
        {
          name: editName,
          description: editDescription,
        },
        token
      );

      setEditingId(null);
      setEditName("");
      setEditDescription("");

      await loadCategories();
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteCategory(id, token);

      setCategories(
        categories.filter(
          (category) => category.id !== id
        )
      );
    } catch (error) {
      setError(error.message);
    }
  }

  if (!token) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Please login first.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h1>Categories</h1>

        {canManage && (
          <button
            className="btn btn-success"
            onClick={() =>
              navigate("/categories/add")
            }
          >
            Add Category
          </button>
        )}

      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center">
          <div className="spinner-border"></div>
        </div>
      )}

      {!loading &&
        !error &&
        categories.length === 0 && (
          <div className="alert alert-info">
            No categories found.
          </div>
        )}

      {!loading &&
        categories.length > 0 && (

          <div className="table-responsive">

            <table className="table table-bordered table-striped">

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>

                  {canManage && (
                    <th>Actions</th>
                  )}

                </tr>

              </thead>

              <tbody>

                {categories.map((category) => (

                  <tr key={category.id}>

                    <td>
                      {category.id}
                    </td>

                    <td>

                      {editingId === category.id ? (

                        <input
                          type="text"
                          className="form-control"
                          value={editName}
                          onChange={(event) =>
                            setEditName(
                              event.target.value
                            )
                          }
                        />

                      ) : (
                        category.name
                      )}

                    </td>

                    <td>

                      {editingId === category.id ? (

                        <textarea
                          className="form-control"
                          rows="3"
                          value={editDescription}
                          onChange={(event) =>
                            setEditDescription(
                              event.target.value
                            )
                          }
                        />

                      ) : (
                        category.description || "-"
                      )}

                    </td>

                    {canManage && (

                      <td>

                        {editingId === category.id ? (

                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() =>
                                handleUpdate(
                                  category.id
                                )
                              }
                            >
                              Save
                            </button>

                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={
                                handleCancelEdit
                              }
                            >
                              Cancel
                            </button>

                          </div>

                        ) : (

                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-warning btn-sm"
                              onClick={() =>
                                handleEdit(category)
                              }
                            >
                              Edit
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                handleDelete(
                                  category.id
                                )
                              }
                            >
                              Delete
                            </button>

                          </div>

                        )}

                      </td>

                    )}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

    </div>
  );
}

export default Categories;