import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import GlassCard from "./GlassCard";

const seriesConfig = {
  voltage: { label: "Voltage", unit: "V", color: "#4CC9F0" },
  current: { label: "Current", unit: "A", color: "#00E5FF" },
  temperature: { label: "Temperature", unit: "C", color: "#FFC857" },
  soc: { label: "SOC", unit: "%", color: "#00FF88" },
  soh: { label: "SOH", unit: "%", color: "#7B61FF" },
};

export default function BatteryChart({ history, selectedMetric, onMetricChange }) {
  const config = seriesConfig[selectedMetric] ?? seriesConfig.voltage;

  return (
    <GlassCard className="chart-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Live graph</span>
          <h2>Real-time telemetry stream</h2>
        </div>
        <div className="segmented-control" aria-label="Chart metric">
          {Object.entries(seriesConfig).map(([key, item]) => (
            <button
              className={key === selectedMetric ? "is-active" : ""}
              key={key}
              onClick={() => onMetricChange(key)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-card__canvas">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 12, right: 12, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="metricGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config.color} stopOpacity={0.55} />
                <stop offset="95%" stopColor={config.color} stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: "rgba(5,8,22,0.92)",
                border: "1px solid rgba(76,201,240,0.28)",
                borderRadius: 14,
                color: "#fff",
              }}
              formatter={(value) => [`${Number(value).toFixed(2)} ${config.unit}`, config.label]}
            />
            <Area
              dataKey={selectedMetric}
              type="monotone"
              stroke={config.color}
              strokeWidth={3}
              fill="url(#metricGlow)"
              dot={false}
              activeDot={{ r: 5, fill: config.color }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
