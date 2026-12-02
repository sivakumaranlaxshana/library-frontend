import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <div className="hero-section">

        <div className="container text-center text-white">

          <h1 className="display-3 fw-bold">
            Welcome to Our Library
          </h1>

          <p className="lead mt-3">
            Discover, search and manage your favorite books.
          </p>

          <Link
            to="/books"
            className="btn btn-light btn-lg mt-3"
          >
            Explore Books
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Home;