import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../api/authApi";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [userInput, setUserInput] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUserInput({ ...userInput, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(userInput);

      if (!res.success) {
        return toast.error(res.message);
      }

      localStorage.setItem("chatapp", JSON.stringify(res.user));

      toast.success("Login successful 🎉");

      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>💬 ChatSphere</h2>

        <p className="login-subtitle">
          Welcome back! Login to continue
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input name="email" value={userInput.email} onChange={handleChange} />

          <label>Password</label>
          <input type="password" name="password" value={userInput.password} onChange={handleChange} />

          <button className="login-btn">Login</button>
        </form>

        <p className="login-footer">
          Don't have account? <Link to="/signup">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;