
const API_URL = "http://localhost:8080/api/jobs";

// Get the JWT token and prepare request headers
function getHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
  };
}

// Handle backend responses
async function handleResponse(response) {
  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || `HTTP Error: ${response.status}`);
  }

  return text ? JSON.parse(text) : null;
}

// GET: Fetch all jobs
export async function getJobs() {
  const response = await fetch(API_URL, {
    headers: getHeaders(),
  });

  return handleResponse(response);
}

// POST: Create a job
export async function createJob(job) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(job),
  });

  return handleResponse(response);
}

// PUT: Update a job
export async function updateJob(id, job) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(job),
  });

  return handleResponse(response);
}

// DELETE: Delete a job
export async function deleteJob(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  return handleResponse(response);
}
