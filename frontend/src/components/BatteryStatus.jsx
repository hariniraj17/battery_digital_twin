import {
  FiActivity,
  FiBatteryCharging,
  FiThermometer,
  FiZap,
  FiRefreshCw,
} from "react-icons/fi";

import AnimatedGauge from "./AnimatedGauge";
import BatteryCard from "./BatteryCard";
import GlassCard from "./GlassCard";

export default function BatteryStatus({ battery }) {
  const health =
    battery.soh >= 95
      ? "Excellent"
      : battery.soh >= 85
      ? "Good"
      : battery.soh >= 70
      ? "Warning"
      : "Critical";

  return (
    <div className="detail-grid">

      <GlassCard className="detail-card detail-card--wide">

        <h2 className="panel-title">🔋 Live Battery</h2>

        <div className="battery-panel">

          <BatteryCard
            soc={battery.soc}
            soh={battery.soh}
            charging={battery.is_charging}
            compact
          />

          <div className="detail-list">

            <span>
              <FiZap />
              Voltage
              <strong>{battery.voltage.toFixed(2)} V</strong>
            </span>

            <span>
              <FiActivity />
              Current
              <strong>{battery.current.toFixed(2)} A</strong>
            </span>

            <span>
              <FiThermometer />
              Temperature
              <strong>{battery.temperature.toFixed(1)} °C</strong>
            </span>

            <span>
              <FiBatteryCharging />
              SOC
              <strong>{battery.soc.toFixed(1)}%</strong>
            </span>

            <span>
              <FiBatteryCharging />
              SOH
              <strong>{battery.soh.toFixed(1)}%</strong>
            </span>

            <span>
              ⚡ Resistance
              <strong>{battery.internal_resistance.toFixed(4)} Ω</strong>
            </span>

            <span>
              🔄 Cycles
              <strong>{battery.cycle_count}</strong>
            </span>

            <span>
              🔌 Status
              <strong>
                {battery.is_charging ? "Charging ⚡" : "Discharging"}
              </strong>
            </span>

            <span>
              ❤️ Health
              <strong>{health}</strong>
            </span>

            <span>
              <FiRefreshCw />
              Updated
              <strong>Live</strong>
            </span>

          </div>

        </div>

      </GlassCard>

      <GlassCard className="detail-card">

        <AnimatedGauge
          label="Battery Health"
          value={battery.soh}
          color="#00FF88"
        />

      </GlassCard>

    </div>
  );
}