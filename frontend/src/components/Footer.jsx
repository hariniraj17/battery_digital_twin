export default function Footer({ lastUpdated }) {
  return (
    <footer className="dashboard-footer">
      <span>Battery Digital Twin Platform</span>
      <span>FastAPI telemetry | React analytics | AI prediction layer</span>
      <span>Last sync: {lastUpdated ? lastUpdated.toLocaleTimeString() : "Waiting"}</span>
    </footer>
  );
}
