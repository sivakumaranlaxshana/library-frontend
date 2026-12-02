const API_URL = "http://127.0.0.1:8000";


// =========================
// COMMON REQUEST
// =========================

async function request(url, options = {}) {
  const response = await fetch(`${API_URL}${url}`, {
    ...options,

    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.detail ||
        data?.message ||
        `Request failed: ${response.status}`
    );
  }

  return data;
}


// =========================
// AUTH
// =========================

// Register
export async function registerUser(userData) {
  return request("/auth/register", {
    method: "POST",

    body: JSON.stringify(userData),
  });
}


// Login
export async function loginUser(username, password) {
  const body = new URLSearchParams();

  body.append("username", username);
  body.append("password", password);

  const response = await fetch(
    `${API_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },

      body: body.toString(),
    }
  );

  const data = await response
    .json()
    .catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.detail || "Login failed"
    );
  }

  return data;
}


// Get My Profile
export async function getMyProfile(token) {
  return request("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// =========================
// BOOKS
// =========================

// Get all books
export async function getBooks(token) {
  return request("/books/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Get one book
export async function getBook(id, token) {
  return request(`/books/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Add book
export async function addBook(bookData, token) {
  return request("/books/", {
    method: "POST",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(bookData),
  });
}


// Update book
export async function updateBook(
  id,
  bookData,
  token
) {
  return request(`/books/${id}`, {
    method: "PUT",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(bookData),
  });
}


// Delete book
export async function deleteBook(id, token) {
  return request(`/books/${id}`, {
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// =========================
// AUTHORS
// =========================

// Get all authors
export async function getAuthors(token) {
  return request("/authors/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Add author
export async function addAuthor(
  authorData,
  token
) {
  return request("/authors/", {
    method: "POST",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(authorData),
  });
}


// Get one author
export async function getAuthor(id, token) {
  return request(`/authors/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Update author
export async function updateAuthor(
  id,
  authorData,
  token
) {
  return request(`/authors/${id}`, {
    method: "PUT",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(authorData),
  });
}


// Delete author
export async function deleteAuthor(
  id,
  token
) {
  return request(`/authors/${id}`, {
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// =========================
// CATEGORIES
// =========================

// Get all categories
export async function getCategories(token) {
  return request("/categories/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Add category
export async function addCategory(
  categoryData,
  token
) {
  return request("/categories/", {
    method: "POST",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(categoryData),
  });
}


// Get one category
export async function getCategory(
  id,
  token
) {
  return request(`/categories/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}


// Update category
export async function updateCategory(
  id,
  categoryData,
  token
) {
  return request(`/categories/${id}`, {
    method: "PUT",

    headers: {
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(categoryData),
  });
}


// Delete category
export async function deleteCategory(
  id,
  token
) {
  return request(`/categories/${id}`, {
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}