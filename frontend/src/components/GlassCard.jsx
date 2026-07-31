import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  delay = 0,
  interactive = false,
  onClick,
}) {
  return (
    <motion.section
      className={`glass-card ${interactive ? "glass-card--interactive" : ""} ${className}`}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={interactive ? { y: -6, scale: 1.01 } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.section>
  );
}
