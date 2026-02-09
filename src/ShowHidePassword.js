import React, { useState } from "react";

function ShowHidePassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <h2>Lab 4: Show / Hide Password</h2>

      {!submitted && (
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          <input type={show ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <label>
            <input type="checkbox" checked={show} onChange={() => setShow(!show)} />
            Show Password
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>
      )}

      {submitted && <p>Entered Email: {email}</p>}
    </div>
  );
}

export default ShowHidePassword;
