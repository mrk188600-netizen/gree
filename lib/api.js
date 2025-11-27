const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

function getAuthToken() {
  if (typeof window === "undefined") return null;
  try {
    const stored = JSON.parse(localStorage.getItem("greenchain:auth"));
    return stored?.token || null;
  } catch {
    return null;
  }
}

function getAuthHeader() {
  const token = getAuthToken();
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "API request failed");
  }
  return response.json();
}

const api = {
  auth: {
    register: async (email, password, name, role) => {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, role }),
      });
      return handleResponse(response);
    },

    login: async (email, password) => {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      return handleResponse(response);
    },
  },

  donations: {
    list: async (status = null, limit = 50, offset = 0) => {
      let url = `${API_URL}/api/donations?limit=${limit}&offset=${offset}`;
      if (status) url += `&status=${status}`;

      const response = await fetch(url, {
        headers: getAuthHeader(),
      });
      return handleResponse(response);
    },

    get: async (id) => {
      const response = await fetch(`${API_URL}/api/donations/${id}`, {
        headers: getAuthHeader(),
      });
      return handleResponse(response);
    },

    create: async (formData) => {
      const token = getAuthToken();
      const response = await fetch(`${API_URL}/api/donations`, {
        method: "POST",
        ...(token && { headers: { Authorization: `Bearer ${token}` } }),
        body: formData,
      });
      return handleResponse(response);
    },

    claim: async (id) => {
      const response = await fetch(`${API_URL}/api/donations/${id}/claim`, {
        method: "POST",
        headers: getAuthHeader(),
      });
      return handleResponse(response);
    },
  },

  verify: {
    get: async (eventId) => {
      const response = await fetch(`${API_URL}/api/verify/${eventId}`, {
        headers: getAuthHeader(),
      });
      return handleResponse(response);
    },

    verify: async (eventId, dataHash, notes = "") => {
      const response = await fetch(`${API_URL}/api/verify/${eventId}/verify`, {
        method: "POST",
        headers: getAuthHeader(),
        body: JSON.stringify({ dataHash, notes }),
      });
      return handleResponse(response);
    },
  },
};

export default api;
