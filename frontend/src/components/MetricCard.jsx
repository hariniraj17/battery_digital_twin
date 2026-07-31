import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import GlassCard from "./GlassCard";

function AnimatedNumber({ value = 0, decimals = 0 }) {
  const spring = useSpring(Number(value) || 0, { stiffness: 80, damping: 18 });
  const display = useTransform(spring, (latest) => latest.toFixed(decimals));

  useEffect(() => {
    spring.set(Number(value) || 0);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
}

export default function MetricCard({
  label,
  value,
  unit = "",
  icon,
  accent = "cyan",
  decimals = 0,
  delay = 0,
  meta,
}) {
  return (
    <GlassCard className={`metric-card metric-card--${accent}`} delay={delay}>
      <div className="metric-card__top">
        <span className="metric-card__icon">{icon}</span>
        <span className="metric-card__label">{label}</span>
      </div>
      <div className="metric-card__value">
        {typeof value === "number" ? <AnimatedNumber value={value} decimals={decimals} /> : value}
        {unit && <small>{unit}</small>}
      </div>
      {meta && <p className="metric-card__meta">{meta}</p>}
    </GlassCard>
  );
}
