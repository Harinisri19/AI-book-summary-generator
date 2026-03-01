import React, { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const generateSummary = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/summarize",
        { text }
      );
      setSummary(response.data.summary);
    } catch (error) {
      alert("Error generating summary");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Book Summary Generator</h1>
      <textarea
        rows="10"
        cols="60"
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button onClick={generateSummary}>Generate</button>
      <p>{summary}</p>
    </div>
  );
}

export default App;