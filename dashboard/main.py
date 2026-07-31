from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from battery_simulator import BatterySimulator
from digital_twin import BatteryDigitalTwin
from ai_model import BatteryAIModel

# ---------------------------------------------------
# Initialize FastAPI
# ---------------------------------------------------

app = FastAPI(
    title="Battery Digital Twin API",
    version="1.0"
)
# -----------------------------
# Data Source Configuration
# -----------------------------

SIMULATION_MODE = True


# Allow React Frontend

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------
# Create Objects
# ---------------------------------------------------

battery = BatterySimulator()

digital_twin = BatteryDigitalTwin()

ai = BatteryAIModel()

print("Training AI Model...")
ai.train()
print("AI Ready")

# ---------------------------------
# Future Hardware Interface
# ---------------------------------

def read_hardware():
    """
    Placeholder for ESP32 / Arduino / BMS.
    Will be implemented later.
    """
    return battery.get_data()

# ---------------------------------
# Get Battery Data
# ---------------------------------

def get_battery_data():

    if SIMULATION_MODE:
        return battery.get_data()

    else:
        return read_hardware()

# ==========================================================
# ADD THIS ENTIRE BLOCK HERE
# ==========================================================

from pydantic import BaseModel

class SimulationInput(BaseModel):
    mode: str
    voltage: float
    current: float
    temperature: float


@app.post("/simulation")
def simulation(input: SimulationInput):

    battery.mode = input.mode
    battery.voltage = input.voltage
    battery.current = input.current
    battery.temperature = input.temperature

    battery.calculate_soc()

    return {
        "message": "Simulation Updated",
        "battery": battery.get_data()
    }

# ==========================================================
# END OF NEW BLOCK
# ==========================================================

@app.get("/")
def home():

    return {

        "Project": "Intelligent Battery Management System",

        "Status": "Running",

        "Version": "1.0"

    }

# ---------------------------------------------------
# Battery Data
# ---------------------------------------------------

@app.get("/battery")
def get_battery():

    return get_battery_data()

# ---------------------------------------------------
# Digital Twin
# ---------------------------------------------------

@app.get("/digital-twin")

def get_twin():

    sensor = get_battery_data()

    twin = digital_twin.update_with_sensor_data(

        sensor["voltage"],

        sensor["current"],

        sensor["temperature"]

    )

    return twin

# ---------------------------------------------------
# AI Prediction
# ---------------------------------------------------

@app.get("/prediction")
def prediction():

    sensor = get_battery_data()

    twin = digital_twin.update_with_sensor_data(
        sensor["voltage"],
        sensor["current"],
        sensor["temperature"]
    )

    prediction = ai.predict(
        voltage=sensor["voltage"],
        current=sensor["current"],
        temperature=sensor["temperature"],
        cycle_count=sensor["cycle_count"],
        internal_resistance=sensor["internal_resistance"]
    )

    prediction["RiskScore"] = ai.battery_risk_score(
        sensor["temperature"],
        prediction["SOH"]
    )

    return prediction

# ---------------------------------------------------
# Complete System
# ---------------------------------------------------

@app.get("/system")

def complete_system():

    sensor = get_battery_data()

    twin = digital_twin.update_with_sensor_data(

        sensor["voltage"],

        sensor["current"],

        sensor["temperature"]

    )

    prediction = ai.predict(

        voltage=sensor["voltage"],

        current=sensor["current"],

        temperature=sensor["temperature"],

        cycle_count=sensor["cycle_count"],

        internal_resistance=sensor["internal_resistance"]

    )

    prediction["RiskScore"] = ai.battery_risk_score(

        sensor["temperature"],

        prediction["SOH"]

    )

    return {

        "battery": sensor,

        "digital_twin": twin,

        "ai_prediction": prediction

    }