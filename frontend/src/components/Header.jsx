import { useEffect, useState } from "react";
import { FiCpu, FiRadio } from "react-icons/fi";
import StatusChip from "./StatusChip";

export default function Header({ online, hardwareOnline }) {
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="top-nav">
      <div className="brand">
        <div className="brand__mark">
          <FiCpu />
        </div>
        <div>
          <h1>Intelligent Battery Management System</h1>
          <p>Digital Twin + AI Powered Battery Health Monitoring</p>
        </div>
      </div>
      <div className="top-nav__status">
        <span className="clock">{clock.toLocaleTimeString()}</span>
        <StatusChip label={online ? "Backend online" : "Backend offline"} tone={online ? "success" : "danger"} pulse={online} />
        <StatusChip
          label={hardwareOnline ? "Hardware linked" : "Hardware standby"}
          tone={hardwareOnline ? "success" : "warning"}
        />
        <FiRadio className="radio-icon" />
      </div>
    </header>
  );
}
