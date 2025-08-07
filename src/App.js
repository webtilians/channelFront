import React, { useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  const backend = process.env.REACT_APP_BACKEND_URL;
  const pingBackend = async () => {
    const res = await fetch(`${backend}/ping`);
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
