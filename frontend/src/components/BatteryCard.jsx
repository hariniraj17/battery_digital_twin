import { motion } from "framer-motion";

export default function BatteryCard({
  soc = 0,
  soh = 0,
  charging = false,
  compact = false,
}) {
  const fill = Math.max(4, Math.min(100, Number(soc) || 0));

  const batteryColor =
    fill >= 70
      ? "#00FF88"
      : fill >= 35
      ? "#FFC857"
      : "#FF4D6D";

  return (
    <div
      className={`battery-visual ${
        compact ? "battery-visual--compact" : ""
      }`}
    >
      <div className="battery-visual__terminal" />

      <div className="battery-visual__shell">

        <motion.div
          className="battery-visual__fill"
          animate={{
            width: `${fill}%`,
            backgroundColor: batteryColor,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          {charging && (
            <motion.span
              className="battery-visual__charge"
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.15, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
              }}
            >
              ⚡
            </motion.span>
          )}
        </motion.div>

        <div className="battery-visual__grid" />

        <motion.div
          className="battery-visual__percentage"
          animate={{
            scale: [1, 1.03, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        >
          {fill.toFixed(0)}%
        </motion.div>
      </div>

      <div className="battery-visual__meta">
        <strong>SOC {Number(soc).toFixed(1)}%</strong>
        <span>SOH {Number(soh).toFixed(1)}%</span>
      </div>
    </div>
  );
}