import AnimatedGauge from "./AnimatedGauge";
import GlassCard from "./GlassCard";

export default function PredictionCard({ prediction }) {
  const risk = Number(prediction.RiskScore ?? 0);

  return (
    <div className="detail-grid detail-grid--three">
      <GlassCard className="detail-card">
        <AnimatedGauge label="SOC prediction" value={prediction.SOC} color="#00FF88" />
      </GlassCard>
      <GlassCard className="detail-card">
        <AnimatedGauge label="SOH prediction" value={prediction.SOH} color="#7B61FF" />
      </GlassCard>
      <GlassCard className="detail-card">
        <AnimatedGauge label="Risk score" value={risk} color={risk > 40 ? "#FF5C7A" : "#4CC9F0"} />
      </GlassCard>
      <GlassCard className="detail-card detail-card--wide">
        <h3>AI inference summary</h3>
        <div className="prediction-strip">
          <span>RUL <strong>{Number(prediction.RUL_days ?? 0).toFixed(0)} days</strong></span>
          <span>Confidence <strong>{risk > 60 ? "72%" : "94%"}</strong></span>
          <span>Anomaly <strong>{prediction.Anomaly ?? "NO"}</strong></span>
        </div>
      </GlassCard>
    </div>
  );
}
