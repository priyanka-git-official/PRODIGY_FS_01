import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

const Register = () => {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name || !email || !password || !confirmPassword) {
  setMessage("Please fill in all fields");
  return;
}

if (!name.trim()) {
  setMessage("Name cannot contain only spaces");
  return;
}

if (!/\S+@\S+\.\S+/.test(email)) {
  setMessage("Please enter a valid email address");
  return;
}

if (password.trim().length === 0) {
  setMessage("Password cannot contain only spaces");
  return;
}

if (password.length < 8) {
  setMessage("Password must be at least 8 characters long");
  return;
}

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      await register({ name, email, password });
      setMessage("Registration successful! You can now log in.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      {message && (
  <p className={message.includes("successful") ? "success-message" : "error-message"}>
    {message}
  </p>
)}

</div>
    </div>
  );
};

export default Register;