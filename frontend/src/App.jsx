import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import SimulationControl from "./pages/SimulationControl";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/simulation" element={<SimulationControl />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;