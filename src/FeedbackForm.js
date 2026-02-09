import React, { useState } from "react";

function FeedbackForm() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <h2>Lab 3: Feedback Form</h2>

      {!submitted && (
        <>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} />
          <p>Characters: {feedback.length}</p>

          {feedback.length > 100 && <p style={{ color: "red" }}>Character limit exceeded!</p>}

          <button disabled={feedback.length > 100} onClick={() => setSubmitted(true)}>
            Submit
          </button>
        </>
      )}

      {submitted && <p>Thank you for your feedback</p>}
    </div>
  );
}

export default FeedbackForm;
