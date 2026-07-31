export default function StatusChip({ label, tone = "neutral", pulse = false }) {
  return (
    <span className={`status-chip status-chip--${tone} ${pulse ? "status-chip--pulse" : ""}`}>
      <span className="status-chip__dot" />
      {label}
    </span>
  );
}
