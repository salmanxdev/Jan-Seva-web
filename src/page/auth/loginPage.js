import React, { useState, useEffect } from "react";
import "./loginPage.css";
import { handleLogin } from "./login";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uid, setUid] = useState("");
  const [role, setRole] = useState("");
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setUid("");
    setRole("");

    try {
      const result = await handleLogin(email, password, navigate);
      if (!result || !result.uid || !result.role) {
        throw new Error("Login succeeded but UID/Role missing");
      }

      setUid(result.uid);
      setRole(result.role);

      // ✅ Save login state
      localStorage.setItem("uid", result.uid);
      localStorage.setItem("role", result.role);
      localStorage.setItem("isLoggedIn", "true");
      setLoggedIn(true);

      // ✅ Trigger custom event so App.js updates immediately
      window.dispatchEvent(new Event("loginStateChanged"));

      alert(
        `✅ Login Success!\nUID: ${result.uid}\nRole: ${result.role}\nNavigating to dashboard...`
      );
    } catch (err) {
      console.error("🔥 Login error:", err);
      setError(err.message || "Login failed");

      alert(
        `❌ Login Failed!\nError: ${err.message || "Unknown error"}\nEmail tried: ${email}`
      );
    } finally {
      setLoading(false);
    }
  };

  // ✅ redirect after state updates
  useEffect(() => {
    if (loggedIn) {
      navigate("/dashboard");
    }
  }, [loggedIn, navigate]);

  return (
    <div className="login-container">
      <div className="left-shapes">
        <div className="shape blue"></div>
        <div className="shape black"></div>
      </div>

      <div className="login-box">
        <h1 className="title">LOGIN</h1>

        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {uid && <p style={{ color: "green" }}>UID: {uid}</p>}
        {role && <p style={{ color: "blue" }}>Role: {role}</p>}

        <form className="loginsection" onSubmit={onSubmit}>
          <input
            className="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            className="submit"
            type="submit"
            value={loading ? "Logging in..." : "Login"}
            disabled={loading}
          />
        </form>
      </div>
    </div>
  );
};

export default LoginPage;