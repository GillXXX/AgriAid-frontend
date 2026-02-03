// src/Marketplace.js
import React from "react";
import "./Marketplace.css";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png";

const sampleProducts = [
  { 
    id: 1, 
    name: "Fresh Tomatoes", 
    price: "₱100 / kg", 
    description: "Organic, farm-grown tomatoes.", 
    location: "Batangas, Philippines",
    image: "https://via.placeholder.com/400x250?text=Tomatoes" 
  },
  { 
    id: 2, 
    name: "Mangoes", 
    price: "₱150 / kg", 
    description: "Sweet mangoes from local farms.", 
    location: "Guimaras, Philippines",
    image: "https://via.placeholder.com/400x250?text=Mangoes" 
  },
  { 
    id: 3, 
    name: "Corn", 
    price: "₱80 / kg", 
    description: "Freshly harvested corn.", 
    location: "Isabela, Philippines",
    image: "https://via.placeholder.com/400x250?text=Corn" 
  },
];

export default function Marketplace() {
  return (
    <div className="marketplace-page min-vh-100 d-flex flex-column">
         <div className="d-flex ms-4">
                    <Link to="/" className="btn btn-outline-light my-3">
                      Back to Home
                    </Link>
                  </div>
      <div className="container py-5 text-light">
        <h1 className="text-center mb-5 fw-bold display-5">
          🌾 Farmers' <span className="text-warning">Marketplace</span>
        </h1>

        <div className="row g-4">
          {sampleProducts.map((product) => (
            <div key={product.id} className="col-md-4">
              <div className="card product-card h-100 shadow-lg border-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{product.name}</h5>
                  <p className="card-text text-secondary">{product.description}</p>
                  <p className="card-text text-info mb-2">
                    📍 {product.location}
                  </p>
                  <h6 className="text-success fw-bold mb-3">{product.price}</h6>
                  <button className="btn btn-warning fw-bold mt-auto">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
