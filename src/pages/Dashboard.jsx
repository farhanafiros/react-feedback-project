
import { useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useFeedback } from "../context/FeedbackContext";

function Dashboard() {
  const { currentUser } = useAuth();

  const {
    feedbacks,
    addFeedback,
    deleteFeedback,
  } = useFeedback();

  const [feedbackText, setFeedbackText] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const myFeedbacks = feedbacks.filter(
    (feedback) => feedback.email === currentUser.email
  );

  function submitFeedback() {
    if (!feedbackText.trim()) {
      setMessage("Please enter your feedback");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      user: currentUser.name,
      email: currentUser.email,
      text: feedbackText.trim(),
      rating,
      date: new Date().toLocaleDateString(),
    };

    addFeedback(newFeedback);

    setFeedbackText("");
    setRating(5);
    setMessage("Feedback submitted successfully!");
  }

  return (
    <div className="dashboard">
      <Navbar />

      <div className="dashboard-content">
        <div className="welcome">
          <span className="tag">YOUR FEEDBACK MATTERS</span>

          <h1>Feedback Dashboard</h1>

          <p>
            Share your experience and help us improve.
          </p>
        </div>

        <div className="feedback-form">
          <h2>Share Your Feedback</h2>

          <p className="form-subtitle">
            Tell us about your experience.
          </p>

          <label>Your Rating</label>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= rating ? "active-star" : ""}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          <label>Your Message</label>

          <textarea
            placeholder="Write your feedback here..."
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
          />

          <button
            className="submit-btn"
            onClick={submitFeedback}
          >
            Submit Feedback →
          </button>

          {message && (
            <p className="message">{message}</p>
          )}
        </div>

        <div className="feedback-list">
          <h2>My Feedback ({myFeedbacks.length})</h2>

          {myFeedbacks.length === 0 ? (
            <div className="empty">
              <h3>No feedback yet</h3>
              <p>Your feedback will appear here.</p>
            </div>
          ) : (
            myFeedbacks.map((feedback) => (
              <div
                className="feedback-card"
                key={feedback.id}
              >
                <div className="card-top">
                  <div className="user-avatar">
                    {feedback.user.charAt(0).toUpperCase()}
                  </div>

                  <div className="user-info">
                    <h3>{feedback.user}</h3>
                    <span>{feedback.date}</span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteFeedback(feedback.id)}
                  >
                    Delete
                  </button>
                </div>

                <div className="rating-display">
                  {"★".repeat(feedback.rating)}
                  {"☆".repeat(5 - feedback.rating)}
                </div>

                <p className="feedback-text">
                  {feedback.text}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
