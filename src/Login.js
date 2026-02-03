import React, { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png"; // import your logo

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password });
    alert("Login clicked (frontend only).");
  };

  return (
    <div className="login-page bg-dark text-light min-vh-100 d-flex flex-column">
      {/* Logo top-left */}
      <div className="p-3">
        <Link to="/" className="navbar-brand fw-bold text-primary d-flex align-items-center">
      <img
        src={logo}
        alt="Agri-Aid Logo"
        style={{ height: "80px", width: "6%" }}
      />AGRI-AID
    </Link>
      </div>

      {/* Centered container */}
      <div className="container flex-grow-1 d-flex justify-content-center align-items-center">
        <div
          className="card bg-secondary text-light p-4 shadow-lg rounded-4"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          <h2 className="text-center mb-4 fw-bold text-warning">Welcome Back</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="fw-semibold">Email</label>
              <input
                type="email"
                className="form-control border-0 rounded-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="fw-semibold">Password</label>
              <input
                type="password"
                className="form-control border-0 rounded-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              className="btn btn-primary w-100 fw-bold rounded-3"
              type="submit"
            >
              Login
            </button>
          </form>
          <p className="mt-3 text-center">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-warning fw-bold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
