import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#111827",
      color: "white"
    }}>
      <div style={{
        background: "#1f2937",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
      }}>
        <h1>🔐 AgentFlow Login</h1>
        <input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", width: "200px", marginTop: "10px" }}
        />
        <br /><br />
        <button
          onClick={() => onLogin(email)}
          style={{
            padding: "10px 20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;