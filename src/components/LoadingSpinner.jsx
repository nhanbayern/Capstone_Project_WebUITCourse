import React from "react";

function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p style={{ color: "#6b7280", marginTop: "1rem" }}>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
