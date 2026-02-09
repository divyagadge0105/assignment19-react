import React, { useState } from "react";

function RegistrationForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setError("All fields are required");
      return;
    }

    setSuccess(true);
    setError("");
  };

  return (
    <div>
      <h2>Lab 1: Registration Form</h2>

      {!success && (
        <form onSubmit={handleSubmit}>
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <br />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <button type="submit">Register</button>
        </form>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p>Registration Successful</p>}
    </div>
  );
}

export default RegistrationForm;
