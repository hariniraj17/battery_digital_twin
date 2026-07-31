import random
from datetime import datetime


class BatterySimulator:
    """
    Battery Simulator
    Supports:
    - Charging
    - Discharging
    - Idle
    - Fault Injection
    - Future Hardware Integration
    """

    def __init__(self):

        # Battery Specifications
        self.nominal_voltage = 3.7
        self.max_voltage = 4.2
        self.min_voltage = 3.0

        # Initial State
        self.voltage = 3.70
        self.current = 2.0
        self.temperature = 25.0

        self.soc = 60.0
        self.soh = 100.0

        self.cycle_count = 0
        self.internal_resistance = 0.05

        # Operating Mode
        self.mode = "charging"

        # Faults
        self.fault_active = False
        self.fault_type = None

        self.calculate_soc()

    # --------------------------------------------------

    def calculate_soc(self):

        soc = (
            (self.voltage - self.min_voltage)
            / (self.max_voltage - self.min_voltage)
        ) * 100

        self.soc = max(0, min(100, soc))

    # --------------------------------------------------

    def update_soh(self):

        self.soh = max(
            70,
            100 - (self.cycle_count * 0.02)
        )

    # --------------------------------------------------

    def update_internal_resistance(self):

        self.internal_resistance = (
            0.05 +
            ((100 - self.soh) * 0.002)
        )

    # --------------------------------------------------

    def simulate_charging(self):

        self.current = random.uniform(1.8, 2.5)

        self.voltage += random.uniform(0.005, 0.02)

        self.temperature += (
            abs(self.current)
            * self.internal_resistance
            * 0.35
        )

        if self.voltage >= self.max_voltage:

            self.voltage = self.max_voltage

            self.current = 0

            self.mode = "idle"

            self.cycle_count += 1

        self.calculate_soc()

    # --------------------------------------------------

    def simulate_discharging(self):

        self.current = -random.uniform(0.8, 2.0)

        self.voltage -= random.uniform(0.005, 0.02)

        self.temperature += (
            abs(self.current)
            * self.internal_resistance
            * 0.25
        )

        if self.voltage <= self.min_voltage:

            self.voltage = self.min_voltage

            self.current = 0

            self.mode = "idle"

        self.calculate_soc()

    # --------------------------------------------------

    def simulate_idle(self):

        self.current = 0

        if self.temperature > 25:
            self.temperature -= 0.1

        if self.temperature < 25:
            self.temperature += 0.05

    # --------------------------------------------------

    def inject_fault(self):

        chance = random.random()

        if chance < 0.03:

            self.fault_active = True

            self.fault_type = random.choice([
                "overheating",
                "voltage_drop",
                "sensor_noise"
            ])

            if self.fault_type == "overheating":

                self.temperature += random.uniform(8, 15)

            elif self.fault_type == "voltage_drop":

                self.voltage -= random.uniform(0.2, 0.5)

            elif self.fault_type == "sensor_noise":

                self.current += random.uniform(-2, 2)

        else:

            self.fault_active = False
            self.fault_type = None

    # --------------------------------------------------

    def update(self):

        if self.mode == "charging":

            self.simulate_charging()

        elif self.mode == "discharging":

            self.simulate_discharging()

        else:

            self.simulate_idle()

        self.inject_fault()

        self.update_soh()

        self.update_internal_resistance()

        self.temperature = max(
            20,
            min(60, self.temperature)
        )

    # --------------------------------------------------

    def set_mode(self, mode):

        if mode in [
            "charging",
            "discharging",
            "idle"
        ]:

            self.mode = mode

    # --------------------------------------------------

    def get_data(self):

        return {

            "timestamp": datetime.now().isoformat(),

            "voltage": round(self.voltage, 2),

            "current": round(self.current, 2),

            "temperature": round(self.temperature, 2),

            "soc": round(self.soc, 2),

            "soh": round(self.soh, 2),

            "cycle_count": self.cycle_count,

            "internal_resistance": round(
                self.internal_resistance,
                4
            ),

            "mode": self.mode,

            # Compatibility with frontend
            "is_charging": self.mode == "charging",

            "fault_active": self.fault_active,

            "fault_type": self.fault_type

        }


# --------------------------------------------------

if __name__ == "__main__":

    battery = BatterySimulator()

    print("=" * 60)
    print("Battery Simulator")
    print("=" * 60)

    battery.set_mode("charging")

    for i in range(20):

        battery.update()

        print(battery.get_data())