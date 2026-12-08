
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState(
    location.state?.message || ""
  );

  function handleLogin() {
    if (!email.trim() || !password) {
      setMessage("Please enter email and password");
      return;
    }

    const result = login(email, password);

    if (result === "success") {
      navigate("/dashboard", { replace: true });
    } else {
      setMessage(result);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="brand">
          <span className="brand-icon">F</span>
          FeedBackly
        </div>

        <div className="hero-text">
          <span className="hero-tag">FEEDBACK COMMUNITY</span>

          <h1>
            Your voice.
            <br />
            Your ideas.
            <br />
            <span>Our growth.</span>
          </h1>

          <p>
            Share your thoughts and help us create
            something better together.
          </p>

          <div className="hero-feature">
            ✓ Every opinion matters
          </div>

          <div className="hero-feature">
            ✓ Make your experience count
          </div>
        </div>

        <p className="footer-text">
          © 2026 FeedBackly
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="small-brand">
            WELCOME TO FEEDBACKLY
          </div>

          <h2>Welcome back!</h2>

          <p className="subtitle">
            Login to share your feedback.
          </p>

          <label>Email Address</label>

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

          <button
            className="auth-btn"
            onClick={handleLogin}
          >
            Login →
          </button>

          {message && (
            <p className="message">{message}</p>
          )}

          <div className="switch-page">
            Don't have an account?

            <Link to="/register">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
