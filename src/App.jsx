import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import Profile from "./pages/Profile";

import Authors from "./pages/Authors";
import AddAuthor from "./pages/AddAuthor";

import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/books"
            element={<Books />}
          />

          <Route
            path="/books/add"
            element={<AddBook />}
          />

          <Route
            path="/books/edit/:id"
            element={<EditBook />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />


          {/* AUTHORS */}

          <Route
            path="/authors"
            element={<Authors />}
          />

          <Route
            path="/authors/add"
            element={<AddAuthor />}
          />


          {/* CATEGORIES */}

          <Route
            path="/categories"
            element={<Categories />}
          />

          <Route
            path="/categories/add"
            element={<AddCategory />}
          />

        </Routes>

      </main>

    </BrowserRouter>
  );
}

export default App;