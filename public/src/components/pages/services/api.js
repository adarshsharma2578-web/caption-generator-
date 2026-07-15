const API_BASE_URL = " http://127.0.0.1:8000/api";

export const generateContent = async (formData) => {
  // Hardcode the absolute URL to ensure it points to the backend
  const response = await fetch("http://127.0.0.1:8000/api/generate", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
});
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return await response.json();
};