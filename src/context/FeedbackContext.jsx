
import {
  createContext,
  useContext,
  useState,
} from "react";

const FeedbackContext = createContext();

export function FeedbackProvider({ children }) {
  const [feedbacks, setFeedbacks] = useState(
    () => JSON.parse(localStorage.getItem("feedbacks")) || []
  );

  function addFeedback(feedback) {
    const updatedFeedbacks = [
      feedback,
      ...feedbacks,
    ];

    setFeedbacks(updatedFeedbacks);

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(updatedFeedbacks)
    );
  }

  function deleteFeedback(id) {
    const updatedFeedbacks = feedbacks.filter(
      (feedback) => feedback.id !== id
    );

    setFeedbacks(updatedFeedbacks);

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(updatedFeedbacks)
    );
  }

  return (
    <FeedbackContext.Provider
      value={{
        feedbacks,
        addFeedback,
        deleteFeedback,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  return useContext(FeedbackContext);
}
