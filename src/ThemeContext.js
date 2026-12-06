import { createContext, useContext } from "react";

export const ThemeContext = createContext(null);

export function useThemeContext() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useThemeContext must be used inside <ThemeProvider>");
  }
  return value;
}