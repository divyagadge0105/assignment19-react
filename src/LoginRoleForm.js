import React, { useState } from "react";

function LoginRoleForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "Admin") {
      setMessage("Welcome Admin! You have full access");
    } else {
      setMessage("Welcome User! Limited access granted");
    }
  };

  return (
    <div>
      <h2>Lab 2: Login with Role</h2>

      {!message && (
        <form onSubmit={handleSubmit}>
          <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
          <br />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>User</option>
            <option>Admin</option>
          </select>
          <br />
          <button type="submit">Login</button>
        </form>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}

export default LoginRoleForm;
