import { useState } from "react";

import { loginUser } from "../services/authService.js";
import { useAuth } from "../context/AuthContext.jsx";
import { Link, useNavigate, useLocation } from "react-router-dom";



function Login() {
  const location = useLocation();
  const { saveToken } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await loginUser(email, password);

      // Save the JWT token in browser storage
      saveToken(data.token);

      // Go to the dashboard
      navigate("/");
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    {location.state?.message && (
  <p className="success-message">{location.state.message}</p>
)}
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Welcome Back</h1>
        <p>Sign in to manage your job applications.</p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="signup-text">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
