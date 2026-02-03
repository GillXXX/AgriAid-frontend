import React, { useState } from "react";
import { Container, Card, Button, Form, ProgressBar } from "react-bootstrap";
import "./Dashboard.css";

export default function Dashboard() {
  // Farmer decision state
  const [decision, setDecision] = useState("");

  // Sustainability inputs
  const [water, setWater] = useState(100);
  const [fertilizer, setFertilizer] = useState(50);
  const [energy, setEnergy] = useState(20);

  // Calculate carbon footprint dynamically
  const carbon = (
    parseFloat(water) * 0.0003 +
    parseFloat(fertilizer) * 0.0005 +
    parseFloat(energy) * 0.002
  ).toFixed(2);

  // Advice based on input
  let advice = "";
  if (water > 500) advice += "💧 Reduce water usage. ";
  if (fertilizer > 100) advice += "🌿 Optimize fertilizer application. ";
  if (energy > 50) advice += "⚡ Use energy-efficient machinery. ";
  if (!advice) advice = "✅ Excellent! Your farm practices are eco-friendly.";

  // Determine sustainability level
  const sustainabilityLevel =
    carbon < 0.5 ? "success" : carbon < 1 ? "warning" : "danger";

  return (
    <div className="dashboard-bg d-flex flex-column min-vh-100">
      <Container className="py-5">
        <h1 className="text-center mb-5 fw-bold">🌾 AgriAid Dashboard</h1>

        {/* Farmer Decisions & AI Recommendations */}
        <div className="row g-4 mb-4">
          <div className="col-md-6">
            <Card className="card-light p-4 h-100 card-custom">
              <h5>👩‍🌾 Farmer Decision</h5>
              <p>Choose actions for your crops based on experience.</p>
              <div className="d-flex flex-column gap-2">
                <Button
                  variant="warning"
                  onClick={() => setDecision("Moderate Watering")}
                >
                  Moderate Watering
                </Button>
                <Button
                  variant="warning"
                  onClick={() => setDecision("Extra Fertilizer")}
                >
                  Extra Fertilizer
                </Button>
              </div>
            </Card>
          </div>
          <div className="col-md-6">
            <Card className="card-light p-4 h-100 card-custom border border-info">
              <h5 className="text-info">🤖 AI Recommendation</h5>
              <p>Sensor data shows soil moisture is low.</p>
              <p>
                <strong>Suggested Action:</strong> Increase watering by 10%
              </p>
              <p>
                <strong>Fertilizer:</strong> Apply standard nutrients
              </p>
            </Card>
          </div>
        </div>

        {/* Display Farmer Decision */}
        {decision && (
          <Card bg="success" className="p-3 mb-4 text-dark card-custom">
            <h5>✅ Final Human Decision</h5>
            <p>{decision}</p>
          </Card>
        )}

        {/* Sustainability Tracker */}
        <Card bg="info" className="p-3 mb-4 text-dark card-custom">
          <h5>🌱 Environmental Impact Tracker</h5>
          <Form className="mb-3">
            <Form.Group className="mb-2">
              <Form.Label>Water Used Today (liters)</Form.Label>
              <Form.Control
                type="number"
                value={water}
                onChange={(e) => setWater(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Fertilizer Used Today (grams)</Form.Label>
              <Form.Control
                type="number"
                value={fertilizer}
                onChange={(e) => setFertilizer(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Energy Used Today (kWh)</Form.Label>
              <Form.Control
                type="number"
                value={energy}
                onChange={(e) => setEnergy(e.target.value)}
              />
            </Form.Group>
          </Form>

          <div className="row g-3">
            <div className="col-md-4">
              <Card bg="light" className="p-3 text-dark h-100 card-custom">
                <h6>💧 Water Usage</h6>
                <p>{water} liters</p>
              </Card>
            </div>
            <div className="col-md-4">
              <Card bg="light" className="p-3 text-dark h-100 card-custom">
                <h6>🌿 Fertilizer Usage</h6>
                <p>{fertilizer} grams</p>
              </Card>
            </div>
            <div className="col-md-4">
              <Card bg="light" className="p-3 text-dark h-100 card-custom">
                <h6>⚡ Energy Usage</h6>
                <p>{energy} kWh</p>
              </Card>
            </div>
          </div>

          <hr />
          <h6>Estimated CO₂ Impact: {carbon} kg</h6>
          <ProgressBar
            now={Math.min(carbon * 100, 100)}
            variant={sustainabilityLevel}
            label={
              sustainabilityLevel === "success"
                ? "Low"
                : sustainabilityLevel === "warning"
                ? "Moderate"
                : "High"
            }
            className="mb-2"
          />
          <p className="text-warning mb-0">{advice}</p>
        </Card>
      </Container>
    </div>
  );
}
