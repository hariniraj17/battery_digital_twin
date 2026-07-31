import { FiThermometer, FiTarget, FiZap } from "react-icons/fi";
import AnimatedGauge from "./AnimatedGauge";
import GlassCard from "./GlassCard";

export default function DigitalTwinCard({ twin }) {
  const predictedSoc = Number(twin.predicted_soc ?? 0);
  const predictedTemp = Number(twin.predicted_temp ?? 0);
  const accuracy = Number(twin.twin_accuracy ?? 0);
  const thermalRisk = String(twin.thermal_risk ?? "LOW");

  const socFill = Math.max(4, Math.min(100, predictedSoc));
  const tempFill = Math.max(8, Math.min(100, (predictedTemp / 60) * 100));
  const voltageFill = Math.max(8, Math.min(100, (twin.voltage / 4.2) * 100));

  return (
    <div className="detail-grid">
      <GlassCard className="twin-visual">

        {/* Header */}
        <div className="twin-visual__head">
          <div>
            <span className="eyebrow">Digital Twin</span>
            <h2>Virtual Pack Synchronizer</h2>
          </div>

          <div className="accuracy-badge">
            <strong>{accuracy.toFixed(1)}%</strong>
            <small>AI Synchronization</small>
          </div>
        </div>

        {/* Twin Visualization */}
        <div
          className="digital-twin-stage"
          aria-label="Digital Twin Visualization"
        >

          {/* Physical Battery */}
          <div className="twin-panel twin-panel--physical">

            <div className="twin-panel__label">
              <span>Physical Battery</span>
              <strong>Real Battery</strong>
            </div>

            <div className="twin-pack">
              {Array.from({ length: 8 }).map((_, index) => (
                <span className="twin-cell" key={index}>
                  <i />
                </span>
              ))}
            </div>

            <div className="sensor-grid">

              <div>
                <span>Voltage</span>
                <strong>{twin.voltage.toFixed(2)} V</strong>
              </div>

              <div>
                <span>Current</span>
                <strong>{twin.current.toFixed(2)} A</strong>
              </div>

              <div>
                <span>Temperature</span>
                <strong>{twin.temperature.toFixed(1)} °C</strong>
              </div>

            </div>

          </div>

          {/* Sync Animation */}
          <div className="sync-column">

            <div className="data-stream">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <span className="sync-core">⚡</span>

            <small>LIVE SYNC</small>

          </div>

          {/* Digital Twin */}
          <div className="twin-panel twin-panel--virtual">

            <div className="twin-panel__label">
              <span>Digital Twin</span>
              <strong>AI Prediction</strong>
            </div>

            <div className="virtual-pack">
              <span className="virtual-pack__mesh" />
              <span
                className="virtual-pack__glow"
                style={{ width: `${socFill}%` }}
              />

              {Array.from({ length: 12 }).map((_, index) => (
                <i key={index} />
              ))}
            </div>

            <div className="twin-bars">

              <div>
                <span>SOC</span>
                <strong>{predictedSoc.toFixed(1)}%</strong>
                <em>
                  <i style={{ width: `${socFill}%` }} />
                </em>
              </div>

              <div>
                <span>Thermal</span>
                <strong>{predictedTemp.toFixed(1)} °C</strong>
                <em>
                  <i style={{ width: `${tempFill}%` }} />
                </em>
              </div>

              <div>
                <span>Voltage</span>
                <strong>{twin.voltage.toFixed(2)} V</strong>
                <em>
                  <i style={{ width: `${voltageFill}%` }} />
                </em>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>{accuracy.toFixed(1)}%</strong>
                <em>
                  <i style={{ width: `${accuracy}%` }} />
                </em>
              </div>

            </div>

          </div>

        </div>

        {/* Status Strip */}
        <div className="twin-status-strip">

          <span>
            Model Lock
            <strong>
              {accuracy > 90 ? "High Fidelity" : "Calibrating"}
            </strong>
          </span>

          <span>
            Thermal Risk
            <strong>{thermalRisk}</strong>
          </span>

          <span>
            Prediction State
            <strong>
              {thermalRisk === "HIGH" ? "Watch" : "Healthy"}
            </strong>
          </span>

        </div>

      </GlassCard>

      {/* AI Accuracy */}
      <GlassCard className="detail-card">

        <AnimatedGauge
          label="Twin Accuracy"
          value={accuracy}
          color="#4CC9F0"
        />

        <div className="detail-list">

          <span>
            <FiTarget />
            Predicted SOC
            <strong>{predictedSoc.toFixed(1)}%</strong>
          </span>

          <span>
            <FiThermometer />
            Predicted Temp
            <strong>{predictedTemp.toFixed(1)} °C</strong>
          </span>

          <span>
            <FiZap />
            Future State
            <strong>
              {thermalRisk === "HIGH"
                ? "Thermal Watch"
                : "Stable"}
            </strong>
          </span>

        </div>

      </GlassCard>

      {/* Remaining Useful Life */}
      <GlassCard className="detail-card">

        <h3>Remaining Useful Life</h3>

        <h4>AI Estimated</h4>

        <strong className="hero-number">
          {Number(twin.rul_days ?? 0).toFixed(0)}
        </strong>

        <p>
          Battery is expected to operate safely for another{" "}
          <strong>{Number(twin.rul_days ?? 0).toFixed(0)} days</strong>
          {" "}under the current operating conditions.
        </p>

        <div className={`risk-band risk-band--${thermalRisk.toLowerCase()}`}>
          Thermal Risk: {thermalRisk}
        </div>

      </GlassCard>

    </div>
  );
}