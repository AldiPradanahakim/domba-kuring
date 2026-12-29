import { motion, useReducedMotion } from "framer-motion";
import { hoverLift, tapScale } from "../lib/motion.js";

export default function TapButton({
  children,
  className = "",
  hover = true,
  as = "button",
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as] ?? motion.button;

  return (
    <MotionTag
      className={className}
      whileTap={prefersReduced ? undefined : tapScale}
      whileHover={prefersReduced || !hover ? undefined : hoverLift}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
