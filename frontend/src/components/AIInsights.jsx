import GlassCard from "./GlassCard";

export default function AIInsights({ twin }) {
  const accuracy = Number(twin.twin_accuracy ?? 0);
  const risk = twin.thermal_risk ?? "LOW";
  const rul = Number(twin.rul_days ?? 0);

  const recommendation =
    risk === "HIGH"
      ? "Reduce load and inspect battery"
      : risk === "MEDIUM"
      ? "Monitor battery closely"
      : "Continue normal operation";

  return (
    <GlassCard className="detail-card">
      <h3>AI Decision Engine</h3>

      <div className="ai-list">

        <div>
          <span>Model Status</span>
          <strong>Online</strong>
        </div>

        <div>
          <span>Battery Condition</span>
          <strong>{risk === "HIGH" ? "Critical" : "Healthy"}</strong>
        </div>

        <div>
          <span>Thermal Risk</span>
          <strong>{risk}</strong>
        </div>

        <div>
          <span>Remaining Life</span>
          <strong>{rul.toFixed(0)} Days</strong>
        </div>

        <div>
          <span>Recommendation</span>
          <strong>{recommendation}</strong>
        </div>

        <div>
          <span>AI Confidence</span>
          <strong>{accuracy.toFixed(1)}%</strong>
        </div>

      </div>
    </GlassCard>
  );
}