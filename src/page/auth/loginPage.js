// LoginPage.js
import React, { useState } from "react";
import "./loginPage.css";
import { handleLogin } from "./login";  // 👈 import the function

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault(); // stops page reload
    await handleLogin(email, password);
  };

  return (
    <div className="login-container">
      <div className="left-shapes">
        <div className="shape blue"></div>
        <div className="shape black"></div>
      </div>

      <div className="login-box">
        <h1 className="title">LOGIN</h1>
        <form className="loginsection" onSubmit={onSubmit}>
          <input
            className="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}  // 👈 state updates
          />
          <input
            className="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}  // 👈 state updates
          />
          <input className="submit" type="submit" value="Login" />
        </form>
      </div>
    </div>
  );
};

export default LoginPage;