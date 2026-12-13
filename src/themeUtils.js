export const THEME_LABELS = {
  "light-dark": "Light-Dark",
  blue: "Blue",
  pink: "Pink",
  neutral: "Neutral",
  green: "Green",
  dark: "Dark",
};

export const DEFAULT_THEME = "light-dark";

export function getStoredTheme() {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    return window.localStorage.getItem("theme") || DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function persistTheme(theme) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("theme", theme);
  } catch {
    // Ignore storage errors
  }
}

// * Radio button colors are in the App.css file (starting at line ~942)
export const themeValues = {
  "light-dark": {
    "color-scheme": "light dark",
    "--bg-color-1": "light-dark(#ffffff, #15122f)",
    "--bg-color-2": "light-dark(#ffffff, #0c0828)",
    "--bg-color-3": "light-dark(#bce4f9, #0c0828)",
    "--bg-color-4": "light-dark(#f2fafe, #0c0828)",
    "--my-gradient":
      "linear-gradient(light-dark(#63bff005, hsl(248deg 45% 16%)), light-dark(#63bff040, hsl(240, 44%, 6%)))",
    // "--my-gradient":
    //   "linear-gradient(light-dark(#63bff005, hsl(248deg 45% 16%)), light-dark(#343A40, #0B0B13))",
    "--text-color": "light-dark(#07124d, #f2e4e6)",
    "--text-color-disabled": "light-dark(#999999, #bbbbbb)",
    "--text-color-placeholder": "light-dark(#999999, #bbbbbb)",
    "--accent-color-1": "light-dark(#dc5a15, #f493a4)",
    "--accent-color-2": "light-dark(#f36500, #d7556c)",
    "--accent-color-2-hover": "light-dark(#ff6b00, #ed5e77)",
    "--accent-color-3": "light-dark(#09415e, #333)",
  },

  blue: {
    "color-scheme": "light",
    "--bg-color-1": "#ffffff",
    "--bg-color-2": "#ffffff",
    "--bg-color-3": "#bce4f9",
    "--bg-color-4": "#f2fafe",
    "--my-gradient": "linear-gradient(#f6fbfd, #c1e4f9)",
    "--text-color": "#07124d",
    "--text-color-disabled": "#999999",
    "--text-color-placeholder": "#999999",
    "--accent-color-1": "#dc5a15",
    "--accent-color-2": "#f36500",
    "--accent-color-2-hover": "#ff6b00",
    "--accent-color-3": "#09415e",
  },

  pink: {
    "color-scheme": "light",
    "--bg-color-1": "#ffffff",
    "--bg-color-2": "#ffffff",
    "--bg-color-3": "#fcf6fb",
    "--bg-color-4": "#fcf6fb",
    "--my-gradient": "linear-gradient(#fcf6fb, hsl(310 50% 90%))",
    "--text-color": "#36454f",
    "--text-color-disabled": "#999999",
    "--text-color-placeholder": "#999999",
    "--accent-color-1": "#0d4d78",
    "--accent-color-2": "#0d4d78",
    "--accent-color-2-hover": "#1780c6",
    "--accent-color-3": "#0d4d78",
  },

  // TODO: Update names for themes
  neutral: {
    "color-scheme": "light",
    "--bg-color-1": "#ffffff",
    "--bg-color-2": "#ffffff",
    "--bg-color-3": "#ffffff",
    "--bg-color-4": "#f5f4ef",
    "--my-gradient": "linear-gradient(#f5f4ef, #ece7d2)",
    "--text-color": "#06213e",
    "--text-color-disabled": "#999999",
    "--text-color-placeholder": "#999999",
    "--accent-color-1": "#767e2a",
    "--accent-color-2": "#ac321f",
    "--accent-color-2-hover": "#862718",
    "--accent-color-3": "#e3a221",
  },

  green: {
    "color-scheme": "light",
    "--bg-color-1": "#ffffff",
    "--bg-color-2": "#ffffff",
    "--bg-color-3": "#ffffff",
    "--bg-color-4": "#dff3df",
    "--my-gradient": "linear-gradient(#f6fef6, #90ed8a)",
    "--text-color": "#082506",
    "--text-color-disabled": "#999999",
    "--text-color-placeholder": "#999999",
    "--accent-color-1": "#ffea00",
    "--accent-color-2": "#ef517b",
    "--accent-color-2-hover": "#f487a4",
    "--accent-color-3": "#ffea00",
  },

  dark: {
    "color-scheme": "dark",
    "--bg-color-1": "#15122f",
    "--bg-color-2": "#0c0828",
    "--bg-color-3": "#0c0828",
    "--bg-color-4": "#0c0828",
    "--my-gradient": "linear-gradient(#1b163a, #090918)",
    "--text-color": "#f2e4e6",
    "--text-color-disabled": "#bbbbbb",
    "--text-color-placeholder": "#bbbbbb",
    "--accent-color-1": "#f493a4",
    "--accent-color-2": "#d7556c",
    "--accent-color-2-hover": "#ed5e77",
    "--accent-color-3": "#333",
  },
};

export const THEME_NAMES = Object.keys(themeValues);

export function applyTheme(themeName) {
  if (typeof document === "undefined") return;

  const name = themeValues[themeName] ? themeName : DEFAULT_THEME;
  const values = themeValues[name];
  const themeClasses = THEME_NAMES.map((n) => `theme-${n}`);

  [document.documentElement, document.body].forEach((el) => {
    if (!el) return;
    el.dataset.theme = name;
    el.classList.remove(...themeClasses);
    el.classList.add(`theme-${name}`);
    Object.entries(values).forEach(([property, value]) => {
      el.style.setProperty(property, value);
    });
  });
}