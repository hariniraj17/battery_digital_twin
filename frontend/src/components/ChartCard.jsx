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

export default function ChartCard({ title, dataKey, data, color = "#4CC9F0", unit = "" }) {
  return (
    <GlassCard className="mini-chart">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis stroke="rgba(255,255,255,0.35)" tick={{ fontSize: 10 }} />
          <Tooltip
            contentStyle={{
              background: "rgba(5,8,22,0.94)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 12,
              color: "#fff",
            }}
            formatter={(value) => [`${Number(value).toFixed(2)} ${unit}`, title]}
          />
          <Area dataKey={dataKey} type="monotone" stroke={color} fill={color} fillOpacity={0.12} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
