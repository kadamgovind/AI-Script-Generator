import React, { useState } from "react";
import { generateContent } from "../services/api";

function ChatBox() {
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("caption");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return alert("Enter topic");

    setLoading(true);
    setResult("");

    const res = await generateContent(topic, type);

    if (res.status === "success") {
      setResult(res.data);
    } else {
      setResult("❌ Error: " + res.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Reel Generator 🚀</h2>

      <input
        type="text"
        placeholder="Enter topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <br /><br />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="caption">Caption</option>
        <option value="script">Script</option>
        <option value="news">News</option>
      </select>

      <br /><br />

      <button onClick={handleGenerate}>
        Generate
      </button>

      <br /><br />

      {loading && <p>⏳ Generating...</p>}

      <pre style={{
        background: "#111",
        color: "white",
        padding: "15px",
        whiteSpace: "pre-wrap"
      }}>
        {result}
      </pre>
    </div>
  );
}

export default ChatBox;