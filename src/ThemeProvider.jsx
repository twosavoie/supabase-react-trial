import { useMemo } from "react";
import PropTypes from "prop-types";
import { useTheme } from "./useTheme";
import { ThemeContext } from "./ThemeContext";

export default function ThemeProvider({ session, children }) {
  const [theme, updateTheme] = useTheme(session);
  const value = useMemo(() => ({ theme, updateTheme }), [theme, updateTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  session: PropTypes.object,
  children: PropTypes.node,
};
