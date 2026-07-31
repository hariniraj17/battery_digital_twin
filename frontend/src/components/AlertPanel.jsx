import { FiAlertCircle, FiCheckCircle, FiThermometer, FiZap } from "react-icons/fi";
import GlassCard from "./GlassCard";
import StatusChip from "./StatusChip";

export default function AlertPanel({ battery, prediction, twin }) {
  const alerts = [
    {
      label: "Active faults",
      value: battery.fault_active ? battery.fault_type : "None",
      tone: battery.fault_active ? "danger" : "success",
      icon: battery.fault_active ? <FiAlertCircle /> : <FiCheckCircle />,
    },
    {
      label: "AI anomaly",
      value: prediction.Anomaly === "YES" ? "Detected" : "Clear",
      tone: prediction.Anomaly === "YES" ? "danger" : "success",
      icon: <FiZap />,
    },
    {
      label: "Thermal alerts",
      value: twin.thermal_risk ?? "LOW",
      tone: twin.thermal_risk === "HIGH" ? "danger" : twin.thermal_risk === "MEDIUM" ? "warning" : "success",
      icon: <FiThermometer />,
    },
  ];

  return (
    <div className="detail-grid detail-grid--three">
      {alerts.map((alert) => (
        <GlassCard className="alert-card" key={alert.label}>
          <span className="alert-card__icon">{alert.icon}</span>
          <p>{alert.label}</p>
          <StatusChip label={alert.value} tone={alert.tone} />
        </GlassCard>
      ))}
      <GlassCard className="detail-card detail-card--wide">
        <h3>Protection checks</h3>
        <div className="check-grid">
          <StatusChip label="Over voltage clear" tone={battery.voltage > 4.15 ? "warning" : "success"} />
          <StatusChip label="Over current clear" tone={Math.abs(battery.current) > 2.6 ? "warning" : "success"} />
          <StatusChip label="Healthy state active" tone="success" pulse />
        </div>
      </GlassCard>
    </div>
  );
}
