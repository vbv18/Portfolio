import { useReducedMotion } from "framer-motion";
import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars";
import { useTheme } from "@/hooks/use-theme";

// Same values as --color-circuit and --color-accent in index.css.
const palette = {
  light: ["#2f7d74", "#93690f"],
  dark: ["#52c7b8", "#dba53f"],
} as const;

export function SiteBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();

  return (
    <GravityStarsBackground
      colors={palette[resolvedTheme]}
      paused={Boolean(prefersReducedMotion)}
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
