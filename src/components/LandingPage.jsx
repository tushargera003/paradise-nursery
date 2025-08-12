import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        color: "#fff",
        textAlign: "center",
      }}
    >
      {/* Dark overlay for better text readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
      ></div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "600px" }}>
        <h1
          style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "1rem" }}
        >
          Paradise Nursery
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            marginBottom: "2rem",
            lineHeight: "1.6",
          }}
        >
          Welcome to Paradise Nursery! We offer a variety of plants for your
          home and garden.
        </p>
        <Link to="/products">
          <button
            style={{
              backgroundColor: "#4CAF50",
              color: "white",
              padding: "0.75rem 2rem",
              fontSize: "1rem",
              border: "none",
              borderRadius: "25px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
          >
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
