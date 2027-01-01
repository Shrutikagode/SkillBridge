import { useState } from "react";
import "./Login.css";

function Login({ onLogin, onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch(
        "https://skillbridge-88nv.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      // Store logged-in user information
      localStorage.setItem(
        "skillbridgeUser",
        JSON.stringify(data.user)
      );

      alert("Login successful! 🎉");

      onLogin();
    } catch (error) {
      console.log("Login error:", error);
      alert(
        "Unable to connect to server. Please make sure the backend is running."
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          🚀
        </div>

        <h1>Welcome Back</h1>

        <p>
          Login to continue your SkillBridge journey.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login →
          </button>

        </form>

        <div className="auth-footer">

          <span>
            Don't have an account?
          </span>

          <button
            type="button"
            className="signup-link"
            onClick={onSignup}
          >
            Sign Up
          </button>

        </div>

      </div>
    </div>
  );
}

export default Login;