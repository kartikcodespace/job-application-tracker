
const AUTH_API_URL = "http://localhost:8080/api/auth";

// Handle API responses
async function handleAuthResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || data.error || "Authentication failed"
    );
  }

  return data;
}

// Login existing user
export async function loginUser(email, password) {
  const response = await fetch(`${AUTH_API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return handleAuthResponse(response);
}

// Register new user
export async function registerUser(name, email, password) {
  const response = await fetch(`${AUTH_API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  return handleAuthResponse(response);
}
