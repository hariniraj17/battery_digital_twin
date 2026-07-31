import { FiAlertTriangle, FiBatteryCharging, FiCpu, FiHardDrive, FiTrendingUp, FiZap } from "react-icons/fi";
import GlassCard from "./GlassCard";

const navItems = [
  { id: "battery", label: "Battery", detail: "Live pack telemetry", icon: <FiBatteryCharging /> },
  { id: "twin", label: "Digital Twin", detail: "Virtual cell model", icon: <FiCpu /> },
  { id: "ai", label: "AI Prediction", detail: "SOC, SOH, RUL", icon: <FiZap /> },
  { id: "analytics", label: "Analytics", detail: "Historical trends", icon: <FiTrendingUp /> },
  { id: "alerts", label: "Alerts", detail: "Fault detection", icon: <FiAlertTriangle /> },
  { id: "hardware", label: "Hardware", detail: "ESP32 readiness", icon: <FiHardDrive /> },
];

export default function NavigationGrid({ activePanel, onSelect }) {
  return (
    <section className="navigation-grid" aria-label="Dashboard sections">
      {navItems.map((item, index) => (
        <GlassCard
          className={`nav-card ${activePanel === item.id ? "is-active" : ""}`}
          delay={index * 0.04}
          interactive
          key={item.id}
          onClick={() => onSelect(item.id)}
        >
          <span className="nav-card__icon">{item.icon}</span>
          <div>
            <h3>{item.label}</h3>
            <p>{item.detail}</p>
          </div>
        </GlassCard>
      ))}
    </section>
  );
}
