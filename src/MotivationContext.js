import { createContext, useContext } from "react";

export const MotivationContext = createContext(null);

export function useMotivationContext() {
  const value = useContext(MotivationContext);
  if (!value) {
    throw new Error(
      "useMotivationContext must be used inside <MotivationProvider>",
    );
  }
  return value;
}
