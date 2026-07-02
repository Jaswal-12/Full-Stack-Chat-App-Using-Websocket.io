import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../api/authApi";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    fullname: "",
    username: "",
    email: "",
    gender: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await registerUser(data);

      if (!res.success) {
        return toast.error(res.message);
      }

      toast.success("Account created successfully 🎉");

      setData({
        fullname: "",
        username: "",
        email: "",
        gender: "",
        password: "",
      });

      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>💬 ChatSphere</h2>

        <p className="signup-subtitle">
          Create your account and start chatting
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input name="fullname" value={data.fullname} onChange={handleChange} />

          <label>Username</label>
          <input name="username" value={data.username} onChange={handleChange} />

          <label>Email</label>
          <input name="email" value={data.email} onChange={handleChange} />

          <label>Gender</label>
          <select name="gender" value={data.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <label>Password</label>
          <input type="password" name="password" value={data.password} onChange={handleChange} />

          <button className="signup-btn">Create Account</button>
        </form>

        <p className="signup-footer">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;