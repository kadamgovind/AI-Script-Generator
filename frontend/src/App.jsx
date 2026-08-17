import { useState } from "react";

function App() {
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("caption");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!topic) {
      alert("Enter topic");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("http://127.0.0.1:8000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          topic: topic,
          type: type
        })
      });

      const data = await res.json();

      // ✅ FIXED RESPONSE HANDLING
      if (data.status === "success") {
        setResult(data.data);
      } else {
        setResult("❌ Error: " + data.message);
      }

    } catch (err) {
      console.error(err);
      setResult("❌ Backend connection error");
    }

    setLoading(false);
  };

  return (
    <div style={{
      padding: 30,
      fontFamily: "Arial",
      background: "#0f0f0f",
      color: "white",
      minHeight: "100vh"
    }}>
      <h1>🔥 AI Reel Tool</h1>

      {/* Input */}
      <input
        placeholder="Enter topic (fitness, AI news, motivation...)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{
          padding: 12,
          width: "60%",
          borderRadius: 8,
          border: "none",
          marginBottom: 10
        }}
      />

      <br />

      {/* Type Selector */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{
          padding: 10,
          borderRadius: 8,
          marginTop: 10
        }}
      >
        <option value="caption">Caption</option>
        <option value="script">Reel Script</option>
        <option value="news">AI News</option>
      </select>

      <br /><br />

      {/* Button */}
      <button
        onClick={generate}
        style={{
          padding: "12px 20px",
          background: "#ff4d4d",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {loading ? "Generating..." : "Generate 🚀"}
      </button>

      <hr style={{ margin: "30px 0", borderColor: "#333" }} />

      {/* Output */}
      <div style={{
        background: "#1e1e1e",
        padding: 20,
        borderRadius: 10
      }}>
        {loading ? (
          <p>⏳ Generating amazing content...</p>
        ) : (
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {result || "Your AI content will appear here..."}
          </pre>
        )}
      </div>
    </div>
  );
}

export default App;