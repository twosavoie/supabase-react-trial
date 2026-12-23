import { useState, useEffect, useRef, useCallback } from "react";
import { getProfile, saveProfile } from "./profileService";
import {
  DEFAULT_THEME,
  getStoredTheme,
  persistTheme,
  applyTheme,
} from "./themeUtils";

export function useTheme(session) {
  const userId = session?.user?.id;
  const [theme, setTheme] = useState(getStoredTheme);
  const previousUserId = useRef(userId);

  // Reset to the default theme when a signed-in user signs out
  useEffect(() => {
    if (previousUserId.current && !userId) {
      setTheme(DEFAULT_THEME);
    }
    previousUserId.current = userId;
  }, [userId]);

  // Reconcile with the database once we know who the user is
  useEffect(() => {
    if (!userId) return;
    let ignore = false;

    async function loadTheme() {
      const { data, error } = await getProfile(userId, "theme");
      if (ignore) return;
      if (error) {
        console.warn(error);
      } else if (data?.theme) {
        setTheme(data.theme);
      }
    }

    loadTheme();
    return () => {
      ignore = true;
    };
  }, [userId]);

  // Apply to the DOM and cache locally whenever it changes
  useEffect(() => {
    persistTheme(theme);
    applyTheme(theme);
  }, [theme]);

  const updateTheme = useCallback(
    async (newTheme) => {
      setTheme(newTheme);
      if (!userId) return;

      const { error } = await saveProfile(userId, { theme: newTheme });
      if (error) alert(error.message);
    },
    [userId],
  );

  return [theme, updateTheme];
}