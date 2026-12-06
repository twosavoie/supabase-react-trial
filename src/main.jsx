import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import "./App.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { applyTheme, getStoredTheme } from "./themeUtils";

applyTheme(getStoredTheme());
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
