import React, { useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  const pingBackend = async () => {
    const res = await fetch("http://localhost:8001/ping");
    const data = await res.json();
    setMsg(data.message);
  };

  return (
    <div>
      <h1>ChannelRush IA Bot</h1>
      <button onClick={pingBackend}>Ping Backend</button>
      <p>{msg}</p>
    </div>
  );
}

export default App;
