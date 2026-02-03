import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaPlus, FaArrowUp } from "react-icons/fa"; // icons
import logo from "./assets/logo.png";

export default function Diagnosis() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (!file) {
      alert("Please upload an image first!");
      return;
    }
    // Later: connect this to backend AI diagnosis API
    alert(`Image "${file.name}" submitted for diagnosis`);
  };

  return (
    <div className="landing-page bg-dark text-light min-vh-100 d-flex flex-column">
      {/* Navbar (same as LandingPage style) */}
      <nav className="navbar navbar-expand-lg navbar-dark px-4">
        <div className="container-fluid">
           <Link to="/" className="navbar-brand fw-bold text-primary d-flex align-items-center">
            <img
              src={logo}
              alt="AgriAid Logo"
              width="80"
              className="me-2"
              style={{ borderRadius: "8px" }}
            />
            AGRI-AID
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container flex-grow-1 d-flex flex-column justify-content-center align-items-center py-5">
        <h1 className="fw-bold mb-3 text-center">
          AI Crop <span className="text-primary">Diagnosis</span>
        </h1>
        <p className="text-light text-center mb-4" style={{ maxWidth: "600px" }}>
          Upload a clear photo of your crop. Our AI will analyze it for possible
          diseases and suggest remedies to help you improve plant health.
        </p>

        {/* ChatGPT-like Search Bar */}
        <div
          className="d-flex align-items-center bg-secondary rounded-pill shadow p-2"
          style={{ maxWidth: "600px", width: "100%" }}
        >
          {/* Upload Button */}
          <label
            htmlFor="file-upload"
            className="btn btn-light rounded-circle d-flex align-items-center justify-content-center me-2"
            style={{ width: "40px", height: "40px" }}
          >
            <FaPlus />
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            className="d-none"
            onChange={handleFileChange}
          />

          {/* File Name or Placeholder */}
          <div className="flex-grow-1 text-start px-2 text-light">
            {file ? file.name : "Upload a crop image to diagnose..."}
          </div>

          {/* Submit Button */}
          <button
            className="btn btn-warning rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: "40px", height: "40px" }}
            onClick={handleSubmit}
          >
            <FaArrowUp />
          </button>
        </div>

        {/* Preview */}
        {file && (
          <div className="mt-4">
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              className="img-fluid rounded shadow"
              style={{ maxHeight: "300px", objectFit: "cover" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
