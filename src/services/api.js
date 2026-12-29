const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const sendContactMessage = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to send message.");
  }
  return data;
};
