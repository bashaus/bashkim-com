import { MotionValue } from "motion/react";
import { createContext, use } from "react";

export type ScrollLockContextValue = {
  scrollYProgress: MotionValue<number>;
};

export const ScrollLockContext = createContext<
  ScrollLockContextValue | undefined
>(undefined);

export function useScrollLock() {
  const context = use(ScrollLockContext);
  if (!context) {
    throw new Error("useScrollProgress must be used within ScrollProvider");
  }

  return context;
}
