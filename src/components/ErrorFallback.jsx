import React from "react";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="error-boundary">
      <h2>⚠️ Something went wrong</h2>
      <p style={{ color: "#6b7280", margin: "1rem 0" }}>
        {error?.message || "An unexpected error occurred"}
      </p>
      <button onClick={resetErrorBoundary}>Try Again</button>
    </div>
  );
}

export default ErrorFallback;
