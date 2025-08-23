import React, { useState } from "react";
import { askAI } from "./openai";

function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const answer = await askAI(input);
    setResponse(answer);
    setInput("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My Own AI 🤖</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          style={{ width: "300px", padding: "8px" }}
        />
        <button type="submit" style={{ marginLeft: "10px", padding: "8px" }}>
          Ask
        </button>
      </form>
      <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
        <strong>AI:</strong> {response}
      </div>
    </div>
  );
}

export default App;
