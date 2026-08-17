const BASE_URL = "http://127.0.0.1:8000";

export const generateContent = async (topic, type) => {
  try {
    const response = await fetch(`${BASE_URL}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic, type }),
    });

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("API Error:", error);
    return { status: "error", message: "Server error" };
  }
};