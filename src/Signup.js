import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png"; // import your logo 
import "./Signup.css"; // for slide animation

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthMonth: "",
    birthDay: "",
    birthYear: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = (e) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", formData);
    alert("Signup complete (frontend only).");
  };

  return (
    <div className="signup-page bg-dark text-light min-vh-100 d-flex flex-column">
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
        <div className="card bg-secondary text-light p-4 shadow-lg rounded-4 slide-container" style={{ maxWidth: "420px", width: "100%" }}>
          <h2 className="text-center mb-4 fw-bold text-warning">Create Your Account</h2>

          {/* Step Indicator */}
          <div className="text-center mb-3">
            <small className="text-light">Step {step} of 3</small>
          </div>

          {/* Step 1: Name */}
          {step === 1 && (
            <form className="slide-form" onSubmit={nextStep}>
              <div className="mb-3">
                <label className="fw-semibold">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="form-control border-0 rounded-3"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="fw-semibold">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="form-control border-0 rounded-3"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-warning w-100 fw-bold rounded-3">Next</button>
            </form>
          )}

          {/* Step 2: Birthday */}
          {step === 2 && (
            <form className="slide-form" onSubmit={nextStep}>
              <div className="mb-3">
                <label className="fw-semibold">Birth Month</label>
                <input
                  type="text"
                  name="birthMonth"
                  className="form-control border-0 rounded-3"
                  value={formData.birthMonth}
                  onChange={handleChange}
                  required
                  placeholder="MM"
                />
              </div>
              <div className="mb-3">
                <label className="fw-semibold">Birth Day</label>
                <input
                  type="number"
                  name="birthDay"
                  className="form-control border-0 rounded-3"
                  value={formData.birthDay}
                  onChange={handleChange}
                  required
                  placeholder="DD"
                />
              </div>
              <div className="mb-3">
                <label className="fw-semibold">Birth Year</label>
                <input
                  type="number"
                  name="birthYear"
                  className="form-control border-0 rounded-3"
                  value={formData.birthYear}
                  onChange={handleChange}
                  required
                  placeholder="YYYY"
                />
              </div>
              <div className="d-flex justify-content-between">
                <button type="button" onClick={prevStep} className="btn btn-outline-light rounded-3">Back</button>
                <button type="submit" className="btn btn-warning rounded-3">Next</button>
              </div>
            </form>
          )}

          {/* Step 3: Phone Number */}
          {step === 3 && (
            <form className="slide-form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control border-0 rounded-3"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+63 912 345 6789"
                />
              </div>
              <div className="d-flex justify-content-between">
                <button type="button" onClick={prevStep} className="btn btn-outline-light rounded-3">Back</button>
                <button type="submit" className="btn btn-success fw-bold rounded-3">Signup</button>
              </div>
            </form>
          )}

          <p className="mt-3 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-warning fw-bold">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
