
import { createContext, useContext, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";
import "./App.css";

// AUTH CONTEXT
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users") || "[]");
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  });

  const register = (name, email, password) => {
    email = email.trim().toLowerCase();

    const exists = users.find((user) => user.email === email);

    if (exists) {
      return "Email already registered";
    }

    const newUser = { name, email, password };
    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    return "success";
  };

  const login = (email, password) => {
    email = email.trim().toLowerCase();

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return false;
    }

    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));

    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

// NAVBAR
function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2>Feedback App</h2>

      <div className="nav-links">
        {currentUser ? (
          <>
            <span>Welcome, {currentUser.name}</span>

            <Link to="/feedback">Feedback</Link>

            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}
      </div>
    </nav>
  );
}

// REGISTER PAGE
function Register() {
  const { register, currentUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill all fields");
      return;
    }

    const result = register(name.trim(), email, password);

    if (result === "success") {
      alert("Registration successful! Please login.");
      navigate("/login");
    } else {
      alert(result);
    }
  };

  if (currentUser) {
    return <Navigate to="/feedback" replace />;
  }

  return (
    <div className="auth-card">
      <h1>Register</h1>
      <p>Create your account</p>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

// LOGIN PAGE
function Login() {
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    const success = login(email, password);

    if (success) {
      alert("Login successful!");
      navigate("/feedback");
    } else {
      alert("Invalid email or password");
    }
  };

  if (currentUser) {
    return <Navigate to="/feedback" replace />;
  }

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <p>Welcome back!</p>

      <form onSubmit={handleSubmit}>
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

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

// PROTECTED ROUTE
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// FEEDBACK PAGE
function Dashboard() {
  const { currentUser } = useAuth();

  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);

  const [feedbacks, setFeedbacks] = useState(() => {
    return JSON.parse(localStorage.getItem("feedbacks") || "[]");
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!feedback.trim()) {
      alert("Please enter your feedback");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      name: currentUser.name,
      email: currentUser.email,
      feedback: feedback.trim(),
      rating: rating,
    };

    const updatedFeedbacks = [...feedbacks, newFeedback];

    setFeedbacks(updatedFeedbacks);
    localStorage.setItem("feedbacks", JSON.stringify(updatedFeedbacks));

    setFeedback("");
    setRating(5);

    alert("Feedback submitted successfully!");
  };

  const myFeedbacks = feedbacks.filter(
    (item) => item.email === currentUser.email
  );

  return (
    <div className="feedback-card">
      <h1>Feedback</h1>
      <p>Hello, {currentUser.name}!</p>
      <p>We value your feedback.</p>

      <form onSubmit={handleSubmit}>
        <label>Rating</label>

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
          <option value={4}>⭐⭐⭐⭐ Good</option>
          <option value={3}>⭐⭐⭐ Average</option>
          <option value={2}>⭐⭐ Poor</option>
          <option value={1}>⭐ Very Poor</option>
        </select>

        <label>Your Feedback</label>

        <textarea
          placeholder="Write your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button type="submit">Submit Feedback</button>
      </form>

      <h2>Your Submitted Feedback</h2>

      {myFeedbacks.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        myFeedbacks.map((item) => (
          <div className="feedback-item" key={item.id}>
            <p>
              <strong>Rating:</strong> {item.rating} ⭐
            </p>

            <p>
              <strong>Feedback:</strong> {item.feedback}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/register" replace />}
          />

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/register" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
