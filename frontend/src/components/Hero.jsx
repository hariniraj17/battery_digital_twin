import { motion } from "framer-motion";
import { FiActivity, FiShield } from "react-icons/fi";
import BatteryCard from "./BatteryCard";
import GlassCard from "./GlassCard";
import StatusChip from "./StatusChip";

export default function Hero({ battery, twin, prediction, online }) {

  const health = Number(
    battery.soh ??
    twin.soh ??
    prediction.SOH ??
    0
  );

  const risk = Number(
    prediction.RiskScore ?? 0
  );

  const batteryMode =
    battery.mode ??
    (battery.is_charging ? "charging" : "discharging");

  return (
    <section className="hero">

      <div className="particle-field">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -18, 0],
              opacity: [0.2, 0.75, 0.2],
            }}
            transition={{
              duration: 4 + (index % 5),
              repeat: Infinity,
              delay: index * 0.18,
            }}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 23) % 92}%`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow">
          AI battery command center
        </span>

        <h2>
          Live monitoring, digital twin intelligence,
          and predictive fault awareness.
        </h2>

        <p>
          A single industrial dashboard for voltage,
          current, temperature, SOC, SOH,
          remaining useful life,
          twin accuracy,
          and hardware readiness.
        </p>

        <div className="hero__chips">

          <StatusChip
            label={online ? "System live" : "Simulation preview"}
            tone={online ? "success" : "warning"}
            pulse={online}
          />

          <StatusChip
            label={risk > 40 ? "Risk elevated" : "Risk nominal"}
            tone={risk > 40 ? "danger" : "success"}
          />

          <StatusChip
            label={`${health.toFixed(1)}% health`}
            tone={health > 85 ? "success" : "warning"}
          />

        </div>
      </motion.div>

      <GlassCard className="hero__battery" delay={0.1}>

        <div className="hero__battery-head">

          <span>Pack status</span>

          <strong>
            {batteryMode === "charging"
              ? "Charging"
              : batteryMode === "discharging"
              ? "Discharging"
              : "Idle"}
          </strong>

        </div>

        <BatteryCard
          soc={battery.soc}
          soh={battery.soh}
          charging={batteryMode === "charging"}
        />

        <div className="hero__system">

          <div>
            <FiActivity />
            <span>Thermal risk</span>
            <strong>{twin.thermal_risk ?? "LOW"}</strong>
          </div>

          <div>
            <FiShield />
            <span>Twin accuracy</span>
            <strong>
              {Number(twin.twin_accuracy ?? 0).toFixed(1)}%
            </strong>
          </div>

        </div>

      </GlassCard>

    </section>
  );
}