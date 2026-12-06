import { useId } from "react";
import { useThemeContext } from "../ThemeContext";
import { THEME_NAMES, THEME_LABELS } from "../themeUtils";

export default function Theme() {
  const { theme: selectedTheme, updateTheme } = useThemeContext();
  const groupId = useId();

  // ? Use fieldset? Have tried before unsuccessfully. Not passing WCAG.
  // May not be an issue when I move this to a select dropdown.
  return (
    <div className="theme-color-picker account-form-widget-elements">
      <label>Choose a color scheme:</label>
      <div className="theme-color-picker__colors">
        {THEME_NAMES.map((name) => {
          const inputId = `${groupId}-${name}`;
          return (
            <span key={name} style={{ display: "contents" }}>
              <label htmlFor={inputId} className="visually-hidden">
                {THEME_LABELS[name]} theme
              </label>
              <input
                type="radio"
                name={`${groupId}-theme`}
                id={inputId}
                className={name === "light" ? "light" : undefined}
                value={name}
                checked={selectedTheme === name}
                onChange={() => updateTheme(name)}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
