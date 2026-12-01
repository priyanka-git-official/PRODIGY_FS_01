import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!/\S+@\S+\.\S+/.test(email)) {
  setMessage("Please enter a valid email address");
  return;
}

    if (!email || !password) {
  setMessage("Please enter both email and password");
  return;
}

    try {
      await login({ email, password });
      navigate("/dashboard");
      setMessage("Login successful!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
      <h2>Welcome Back</h2>

      <form onSubmit={handleSubmit}>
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

        <button type="submit">Login</button>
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

export default Login;