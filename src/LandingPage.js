// src/LandingPage.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./LandingPage.css";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png";

export default function LandingPage() {
  return (
    <div className="landing-page bg-dark text-light min-vh-100 d-flex flex-column">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark px-4">
        <div className="container-fluid">
          <Link
            to="/"
            className="navbar-brand fw-bold text-primary d-flex align-items-center"
          >
            AGRI-AID
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="d-flex ms-4">
            <Link to="/login" className="btn btn-outline-light me-2">
              Login
            </Link>
            <Link to="/signup" className="btn btn-warning fw-bold">
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center py-5">
        <h1 className="display-5 fw-bold">
          Life is better with <span className="text-primary">AGRI-AID SUPPORT</span>
        </h1>
        <div className="my-4">
          <img
            src={logo}
            alt="Agri-Aid Logo"
            className="border-light"
            style={{ width: "500px", height: "350px", objectFit: "cover" }}
          />
        </div>
        <p className="lead mb-4">
          AI-powered Crop Diagnosis and Farmers' Marketplace for better crop health and profits.
        </p>
        <div className="d-flex gap-3">
          <Link to="/diagnosis" className="btn btn-primary btn-lg">
            Try AI Diagnosis
          </Link>
          <Link to="/marketplace" className="btn btn-success btn-lg">
            Explore Marketplace
          </Link>
          <Link to="/dashboard" className="btn btn-info btn-lg">
            My Dashboard
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-5 text-center">
        <h2 className="mb-4 fw-bold">How AgriAid Works</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card bg-secondary text-light h-100">
              <div className="card-body">
                <h5 className="card-title">AI Crop Doctor 👩‍🌾</h5>
                <p className="card-text">
                  Upload plant images for offline disease detection and get treatment advice instantly.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-secondary text-light h-100">
              <div className="card-body">
                <h5 className="card-title">Farmers’ Marketplace 🛒</h5>
                <p className="card-text">
                  Post your harvest, buyers browse crops, place orders, and receive notifications.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-secondary text-light h-100">
              <div className="card-body">
                <h5 className="card-title">Eco-Friendly Farming 🌱</h5>
                <p className="card-text">
                  Monitor water and fertilizer usage to reduce environmental impact and promote sustainable farming.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container text-center py-5">
        <h3 className="mb-3 fw-bold">Get Started with AgriAid Today!</h3>
        <Link to="/signup" className="btn btn-warning btn-lg me-3">
          Sign Up as Farmer
        </Link>
        <Link to="/dashboard" className="btn btn-info btn-lg">
          My Dashboard
        </Link>
      </div>
    </div>
  );
}
