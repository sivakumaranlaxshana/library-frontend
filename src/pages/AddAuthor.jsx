import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { addAuthor } from "../api";
import { useAuth } from "../AuthContext";

function AddAuthor() {
  const navigate = useNavigate();

  const { token, user } = useAuth();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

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
          You do not have permission to add an author.
        </div>
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await addAuthor(
        {
          name: name,
          bio: bio,
        },
        token
      );

      navigate("/authors");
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
                Add Author
              </h2>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">

                  <label className="form-label">
                    Author Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(event) =>
                      setName(event.target.value)
                    }
                    placeholder="Enter author name"
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Biography
                  </label>

                  <textarea
                    className="form-control"
                    rows="5"
                    value={bio}
                    onChange={(event) =>
                      setBio(event.target.value)
                    }
                    placeholder="Enter author biography"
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
                      : "Add Author"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      navigate("/authors")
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

export default AddAuthor;