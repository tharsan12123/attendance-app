import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loginUser = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/attendance");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Employee Login</h2>

      <input
        style={styles.input}
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button style={styles.button} onClick={loginUser}>Login</button>

      <p style={styles.link} onClick={() => navigate("/register")}>
        New user? Create account
      </p>

      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    width: 350,
    margin: "80px auto",
    textAlign: "center",
    padding: 20,
    borderRadius: 8,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  title: { marginBottom: 20 },
  input: {
    width: "100%",
    padding: 12,
    margin: "8px 0",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 16
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 16
  },
  link: { marginTop: 15, color: "blue", cursor: "pointer" },
  error: { color: "red", marginTop: 10 }
};
