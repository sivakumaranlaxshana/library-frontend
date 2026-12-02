import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

function BookCard({ book, onDelete }) {
  const { user } = useAuth();

  const canManageBooks =
    user?.role === "Admin" ||
    user?.role === "Librarian";

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">

        <h5 className="card-title">
          {book.title}
        </h5>

        <p>
          <strong>Price:</strong> Rs. {book.price}
        </p>

        <p>
          <strong>Available:</strong>{" "}
          {book.available ? (
            <span className="badge bg-success">
              Available
            </span>
          ) : (
            <span className="badge bg-danger">
              Not Available
            </span>
          )}
        </p>

        <p>
          <strong>Author ID:</strong>{" "}
          {book.author_id}
        </p>

        <p>
          <strong>Category ID:</strong>{" "}
          {book.category_id}
        </p>

        <div className="d-flex gap-2 mt-3">

          {canManageBooks && (
            <Link
              to={`/books/edit/${book.id}`}
              className="btn btn-primary btn-sm"
            >
              Edit
            </Link>
          )}

          {canManageBooks && (
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(book.id)}
            >
              Delete
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

export default BookCard;