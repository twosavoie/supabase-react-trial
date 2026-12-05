import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { supabase } from "../supabaseClient";
import { fetchProfile } from "../profile";
import {
  getStoredTheme,
  setTheme,
  THEME_CHANGE_EVENT,
} from "../theme";

export default function Theme({ session }) {
  const [selectedTheme, setSelectedTheme] = useState(() => getStoredTheme());

  useEffect(() => {
    let ignore = false;

    async function getThemeProfile() {
      if (!session?.user?.id) return;

      const { data, error } = await fetchProfile(session, "theme");

      if (!ignore) {
        if (error) {
          console.warn(error);
        } else if (data?.theme) {
          setTheme(data.theme);
        }
      }
    }

    getThemeProfile();

    return () => {
      ignore = true;
    };
  }, [session]);

  useEffect(() => {
    function handleThemeChange(event) {
      setSelectedTheme(event.detail.theme);
    }

    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    };
  }, []);

  async function updateProfile(theme) {
    if (!session?.user?.id) return;

    setTheme(theme);

    const { error } = await supabase.from("profiles").upsert({
      id: session.user.id,
      theme,
      updated_at: new Date(),
    });

    if (error) alert(error.message);
  }

  return (
    <div className="theme-color-picker account-form-widget-elements">
      <label>Choose a color scheme:</label>
      <div className="theme-color-picker__colors">
        <label htmlFor="light-dark" className="visually-hidden">
          Light-Dark theme
        </label>
        <input
          type="radio"
          name="theme"
          id="light-dark"
          value="light-dark"
          checked={selectedTheme === "light-dark"}
          onChange={() => updateProfile("light-dark")}
        />

        <label htmlFor="light" className="visually-hidden">
          Light theme
        </label>
        <input
          type="radio"
          id="light"
          className="light"
          name="theme"
          value="light"
          checked={selectedTheme === "light"}
          onChange={() => updateProfile("light")}
        />

        <label htmlFor="pink" className="visually-hidden">
          Pink theme
        </label>
        <input
          type="radio"
          id="pink"
          name="theme"
          value="pink"
          checked={selectedTheme === "pink"}
          onChange={() => updateProfile("pink")}
        />

        <label htmlFor="blue" className="visually-hidden">
          Blue theme
        </label>
        <input
          type="radio"
          id="blue"
          name="theme"
          value="blue"
          checked={selectedTheme === "blue"}
          onChange={() => updateProfile("blue")}
        />

        <label htmlFor="green" className="visually-hidden">
          Green theme
        </label>
        <input
          type="radio"
          id="green"
          name="theme"
          value="green"
          checked={selectedTheme === "green"}
          onChange={() => updateProfile("green")}
        />

        <label htmlFor="dark" className="visually-hidden">
          Dark theme
        </label>
        <input
          type="radio"
          id="dark"
          name="theme"
          value="dark"
          checked={selectedTheme === "dark"}
          onChange={() => updateProfile("dark")}
        />
      </div>
    </div>
  );
}

Theme.propTypes = {
  session: PropTypes.object.isRequired,
};
