import { motion } from "framer-motion";

export default function AnimatedGauge({
  value = 0,
  label,
  unit = "%",
  color = "#00E5FF",
  max = 100,
}) {
  const safeValue = Math.max(0, Math.min(max, Number(value) || 0));
  const degrees = (safeValue / max) * 360;

  return (
    <div className="gauge">

      <motion.div
        className="gauge__ring"
        initial={{ rotate: -90 }}
        animate={{ rotate: 270 }}
        transition={{ duration: 1 }}
        style={{
          background: `conic-gradient(
            ${color} ${degrees}deg,
            rgba(255,255,255,0.08) ${degrees}deg
          )`,
        }}
      >

        <div className="gauge__center">

          <motion.div
            className="gauge__number"
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {safeValue.toFixed(0)}

            <span>{unit}</span>

          </motion.div>

        </div>

      </motion.div>

      <h4>{label}</h4>

    </div>
  );
}