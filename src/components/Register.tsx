import React, { useState } from "react";
import { useUser } from "../context/UserContext";

const Register: React.FC = () => {
  const { registerUser } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser(username, password);
    setUsername("");
    setPassword("");
    alert("User registered successfully! Now you can login.");
  };

  return (
    <form onSubmit={handleRegister}>
      <input
        type="text"
        placeholder="Choose a username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Choose a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
