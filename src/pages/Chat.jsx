import { useState } from "react";

function Chat() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = () => {
    setChat([...chat, msg]);
    setMsg("");
  };

  return (
    <div className="main">
      <h2>🤖 AI Chat</h2>

      <div className="card">
        {chat.map((c, i) => <p key={i}>🧑 {c}</p>)}

        <input value={msg} onChange={(e) => setMsg(e.target.value)} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}

export default Chat;