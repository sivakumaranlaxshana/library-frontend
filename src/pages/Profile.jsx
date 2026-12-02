import { useAuth } from "../AuthContext";

function Profile() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Please login to view your profile.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow">

            <div className="card-body p-4">

              <h2 className="mb-4">
                My Profile
              </h2>

              <div className="mb-3">
                <strong>ID:</strong>{" "}
                {user.id}
              </div>

              <div className="mb-3">
                <strong>Username:</strong>{" "}
                {user.username}
              </div>

              <div className="mb-3">
                <strong>Email:</strong>{" "}
                {user.email}
              </div>

              <div className="mb-3">
                <strong>Full Name:</strong>{" "}
                {user.full_name}
              </div>

              <div className="mb-3">
                <strong>Role:</strong>{" "}
                <span className="badge bg-primary">
                  {user.role}
                </span>
              </div>

              <div>
                <strong>Active:</strong>{" "}
                {user.active ? "Yes" : "No"}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;