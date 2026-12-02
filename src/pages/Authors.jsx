import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAuthors,
  updateAuthor,
  deleteAuthor,
} from "../api";

import { useAuth } from "../AuthContext";

function Authors() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [authors, setAuthors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [editName, setEditName] = useState("");
  const [editBio, setEditBio] = useState("");

  const canManage =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  async function loadAuthors() {
    try {
      setLoading(true);
      setError("");

      const data = await getAuthors(token);

      setAuthors(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadAuthors();
    }
  }, [token]);

  function handleEdit(author) {
    setEditingId(author.id);
    setEditName(author.name);
    setEditBio(author.bio || "");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditName("");
    setEditBio("");
  }

  async function handleUpdate(id) {
    try {
      setError("");

      await updateAuthor(
        id,
        {
          name: editName,
          bio: editBio,
        },
        token
      );

      setEditingId(null);
      setEditName("");
      setEditBio("");

      await loadAuthors();
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this author?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteAuthor(id, token);

      setAuthors(
        authors.filter(
          (author) => author.id !== id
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

        <h1>Authors</h1>

        {canManage && (
          <button
            className="btn btn-success"
            onClick={() =>
              navigate("/authors/add")
            }
          >
            Add Author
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
        authors.length === 0 && (
          <div className="alert alert-info">
            No authors found.
          </div>
        )}

      {!loading &&
        authors.length > 0 && (

          <div className="table-responsive">

            <table className="table table-bordered table-striped">

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Bio</th>

                  {canManage && (
                    <th>Actions</th>
                  )}
                </tr>

              </thead>

              <tbody>

                {authors.map((author) => (

                  <tr key={author.id}>

                    <td>
                      {author.id}
                    </td>

                    <td>

                      {editingId === author.id ? (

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
                        author.name
                      )}

                    </td>

                    <td>

                      {editingId === author.id ? (

                        <textarea
                          className="form-control"
                          rows="3"
                          value={editBio}
                          onChange={(event) =>
                            setEditBio(
                              event.target.value
                            )
                          }
                        />

                      ) : (
                        author.bio || "-"
                      )}

                    </td>

                    {canManage && (

                      <td>

                        {editingId === author.id ? (

                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() =>
                                handleUpdate(
                                  author.id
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
                                handleEdit(author)
                              }
                            >
                              Edit
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                handleDelete(
                                  author.id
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

export default Authors;