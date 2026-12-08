
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  function handleRegister() {
    const result = register(name, email, password);

    if (result === "success") {
      navigate("/login", {
        state: {
          message: "Registration successful! Please login.",
        },
      });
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
          <span className="hero-tag">JOIN OUR COMMUNITY</span>

          <h1>
            Share your
            <br />
            experience.
            <br />
            <span>Make a change.</span>
          </h1>

          <p>
            Create your account and let your feedback
            make a difference.
          </p>

          <div className="hero-feature">
            ✓ Every opinion matters
          </div>

          <div className="hero-feature">
            ✓ Your experience counts
          </div>
        </div>

        <p className="footer-text">
          © 2026 FeedBackly
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="small-brand">
            CREATE YOUR ACCOUNT
          </div>

          <h2>Join FeedBackly!</h2>

          <p className="subtitle">
            Create an account to get started.
          </p>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            onClick={handleRegister}
          >
            Create Account →
          </button>

          {message && (
            <p className="message">{message}</p>
          )}

          <div className="switch-page">
            Already have an account?

            <Link to="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
