import GlassCard from "./GlassCard";
import StatusChip from "./StatusChip";

export default function HardwareCard({ online, lastUpdated }) {
  return (
    <div className="detail-grid detail-grid--three">
      <GlassCard className="detail-card">
        <h3>ESP32 status</h3>
        <StatusChip label={online ? "Bridge ready" : "Standby"} tone={online ? "success" : "warning"} pulse={online} />
      </GlassCard>
      <GlassCard className="detail-card">
        <h3>Sensor status</h3>
        <StatusChip label="Voltage, current, temp" tone="success" />
      </GlassCard>
      <GlassCard className="detail-card">
        <h3>Connection status</h3>
        <StatusChip label={online ? "API stream active" : "Offline preview"} tone={online ? "success" : "danger"} />
      </GlassCard>
      <GlassCard className="detail-card detail-card--wide hardware-table">
        <span>COM Port <strong>Future hardware bridge</strong></span>
        <span>Refresh Rate <strong>1000 ms</strong></span>
        <span>Latest Packet <strong>{lastUpdated ? lastUpdated.toLocaleTimeString() : "Waiting"}</strong></span>
      </GlassCard>
    </div>
  );
}
