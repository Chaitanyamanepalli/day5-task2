// ============================================
// FILE: src/index.js
// ============================================

// Import React
import React from "react";

// Import ReactDOM
import ReactDOM from "react-dom/client";

// Import App component
import App from "./App";

// Create root element
const root = ReactDOM.createRoot(
  document.getElementById("root")
);

// Render App component
root.render(

  <React.StrictMode>

    <App />

  </React.StrictMode>
);
