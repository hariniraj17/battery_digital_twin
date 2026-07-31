import { useState } from "react";

export default function SimulationControl() {

  const [mode, setMode] = useState("charging");
  const [voltage, setVoltage] = useState(3.7);
  const [current, setCurrent] = useState(2.0);
  const [temperature, setTemperature] = useState(25);

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "700px",
        margin: "auto",
        color: "white"
      }}
    >
      <h1>Battery Simulation Control</h1>

      <br />

      <label>Mode</label>

      <select
        value={mode}
        onChange={(e) => setMode(e.target.value)}
      >
        <option value="charging">Charging</option>
        <option value="discharging">Discharging</option>
        <option value="idle">Idle</option>
      </select>

      <br /><br />

      <label>Voltage (V)</label>

      <input
        type="number"
        step="0.01"
        value={voltage}
        onChange={(e)=>setVoltage(e.target.value)}
      />

      <br /><br />

      <label>Current (A)</label>

      <input
        type="number"
        step="0.01"
        value={current}
        onChange={(e)=>setCurrent(e.target.value)}
      />

      <br /><br />

      <label>Temperature (°C)</label>

      <input
        type="number"
        value={temperature}
        onChange={(e)=>setTemperature(e.target.value)}
      />

      <br /><br />

      <button>
        Start Simulation
      </button>

    </div>
  );
}