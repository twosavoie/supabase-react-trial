import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import "./App.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { supabase } from "./supabaseClient";
import { fetchProfile } from "./profile";
import { applyTheme, DEFAULT_THEME, setTheme } from "./theme";

async function startApp() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    applyTheme(DEFAULT_THEME);
  } else {
    const { data, error } = await fetchProfile(session, "theme");

    if (error) {
      console.warn(error);
      applyTheme(DEFAULT_THEME);
    } else {
      setTheme(data?.theme || DEFAULT_THEME);
    }
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <ErrorBoundary>
        <App initialSession={session} />
      </ErrorBoundary>
    </StrictMode>,
  );
}

startApp();
