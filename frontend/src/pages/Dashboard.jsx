import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiActivity,
  FiBatteryCharging,
  FiCpu,
  FiRepeat,
  FiThermometer,
  FiZap,
} from "react-icons/fi";

import AlertPanel from "../components/AlertPanel";
import BatteryChart from "../components/BatteryChart";
import BatteryStatus from "../components/BatteryStatus";
import ChartCard from "../components/ChartCard";
import DigitalTwinCard from "../components/DigitalTwinCard";
import Footer from "../components/Footer";
import HardwareCard from "../components/HardwareCard";
import Header from "../components/Header";
import Hero from "../components/Hero";
import MetricCard from "../components/MetricCard";
import NavigationGrid from "../components/NavigationGrid";
import PredictionCard from "../components/PredictionCard";

import "../styles/dashboard.css";

const panelTitles = {
  battery: "Battery panel",
  twin: "Digital Twin",
  ai: "AI Prediction",
  analytics: "Analytics",
  alerts: "Alerts",
  hardware: "Hardware",
};

export default function Dashboard() {
  const [online, setOnline] = useState(false);

  const [battery, setBattery] = useState({
    voltage: 0,
    current: 0,
    temperature: 0,
    soc: 0,
    soh: 0,
    cycle_count: 0,
    internal_resistance: 0,
    mode: "idle",
    fault_active: false,
    fault_type: null,
  });

  const [twin, setTwin] = useState({
    predicted_soc: 0,
    predicted_temp: 0,
    thermal_risk: "LOW",
    rul_days: 0,
    twin_accuracy: 0,
    soh: 0,
  });

  const [prediction, setPrediction] = useState({
    SOC: 0,
    SOH: 0,
    RUL_days: 0,
    Anomaly: "NO",
    RiskScore: 0,
  });

  const [history, setHistory] = useState([]);

  const [selectedMetric, setSelectedMetric] = useState("voltage");

  const [activePanel, setActivePanel] = useState("battery");

  useEffect(() => {
    async function fetchSystem() {
      try {
        const res = await fetch("http://127.0.0.1:8000/system");

        const data = await res.json();

        setOnline(true);

        setBattery(data.battery);
        setTwin(data.digital_twin);
        setPrediction(data.ai_prediction);

        setHistory((prev) => [
          ...prev.slice(-19),
          {
            time: new Date().toLocaleTimeString(),
            voltage: data.battery.voltage,
            current: data.battery.current,
            temperature: data.battery.temperature,
            soc: data.battery.soc,
            soh: data.battery.soh,
            predictedSoc: data.digital_twin.predicted_soc,
          },
        ]);
      } catch (e) {
        setOnline(false);
        console.log(e);
      }
    }

    fetchSystem();

    const timer = setInterval(fetchSystem, 1000);

    return () => clearInterval(timer);
  }, []);

  const metrics = [
    {
      label: "Voltage",
      value: battery.voltage,
      unit: "V",
      icon: <FiZap />,
      decimals: 2,
      accent: "blue",
    },
    {
      label: "Current",
      value: battery.current,
      unit: "A",
      icon: <FiActivity />,
      decimals: 2,
      accent: "cyan",
    },
    {
      label: "Temperature",
      value: battery.temperature,
      unit: "C",
      icon: <FiThermometer />,
      decimals: 1,
      accent: "warning",
    },
    {
      label: "SOC",
      value: battery.soc,
      unit: "%",
      icon: <FiBatteryCharging />,
      decimals: 1,
      accent: "success",
    },
    {
      label: "SOH",
      value: battery.soh,
      unit: "%",
      icon: <FiCpu />,
      decimals: 1,
      accent: "purple",
    },
    {
      label: "Battery Mode",
      value:
        battery.mode?.charAt(0).toUpperCase() +
          battery.mode?.slice(1) || "Idle",
      icon: <FiRepeat />,
      accent:
        battery.mode === "charging"
          ? "success"
          : battery.mode === "discharging"
          ? "blue"
          : "warning",
      meta: "Live simulator state",
    },
    {
      label: "Internal Resistance",
      value: battery.internal_resistance,
      unit: "ohm",
      icon: <FiActivity />,
      decimals: 4,
      accent: "cyan",
    },
    {
      label: "Cycle Count",
      value: battery.cycle_count,
      icon: <FiRepeat />,
      decimals: 0,
      accent: "purple",
      meta: "Aging counter",
    },
  ];

  const renderPanel = () => {
    if (activePanel === "twin")
      return <DigitalTwinCard twin={twin} />;

    if (activePanel === "ai")
      return <PredictionCard prediction={prediction} />;

    if (activePanel === "alerts")
      return (
        <AlertPanel
          battery={battery}
          prediction={prediction}
          twin={twin}
        />
      );

    if (activePanel === "hardware")
      return (
        <HardwareCard
          online={online}
          lastUpdated={new Date()}
        />
      );

    if (activePanel === "analytics") {
      return (
        <div className="analytics-grid">
          <ChartCard
            title="Historical SOC"
            dataKey="soc"
            data={history}
            color="#00FF88"
            unit="%"
          />

          <ChartCard
            title="Historical SOH"
            dataKey="soh"
            data={history}
            color="#7B61FF"
            unit="%"
          />

          <ChartCard
            title="Temperature Trend"
            dataKey="temperature"
            data={history}
            color="#FFC857"
            unit="C"
          />

          <ChartCard
            title="Voltage Trend"
            dataKey="voltage"
            data={history}
            color="#4CC9F0"
            unit="V"
          />

          <ChartCard
            title="Prediction Trend"
            dataKey="predictedSoc"
            data={history}
            color="#00E5FF"
            unit="%"
          />
        </div>
      );
    }

    return <BatteryStatus battery={battery} />;
  };

  return (
    <main className="dashboard-shell">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />

      <Header
        online={online}
        hardwareOnline={online}
      />

      <Hero
        battery={battery}
        twin={twin}
        prediction={prediction}
        online={online}
      />

      <section
        className="summary-grid"
        aria-label="Battery summary"
      >
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.label}
            {...metric}
            delay={index * 0.035}
          />
        ))}
      </section>

      <BatteryChart
        history={history}
        selectedMetric={selectedMetric}
        onMetricChange={setSelectedMetric}
      />

      <div className="section-heading section-heading--spaced">
        <div>
          <span className="eyebrow">
            Interactive bento navigation
          </span>
          <h2>Operational modules</h2>
        </div>
      </div>

      <NavigationGrid
        activePanel={activePanel}
        onSelect={setActivePanel}
      />

      <section className="dynamic-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              Dynamic content area
            </span>
            <h2>{panelTitles[activePanel]}</h2>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePanel}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {renderPanel()}
          </motion.div>
        </AnimatePresence>
      </section>

      <Footer lastUpdated={new Date()} />
    </main>
  );
}