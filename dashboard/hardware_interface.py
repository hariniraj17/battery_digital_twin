# hardware_interface.py

import random
from datetime import datetime


class HardwareInterface:
    """
    Hardware abstraction layer

    Current:
        Uses simulation data

    Future:
        Reads data from ESP32
    """

    def __init__(self, mode="simulation"):

        self.mode = mode

        self.last_data = {
            "timestamp": datetime.now().isoformat(),
            "voltage": 3.7,
            "current": 0.0,
            "temperature": 25.0,
            "soc": 100.0,
            "soh": 100.0,
            "is_charging": True
        }

    def set_mode(self, mode):

        if mode not in ["simulation", "hardware"]:
            raise ValueError(
                "Mode must be simulation or hardware"
            )

        self.mode = mode

    def get_sensor_data(self):

        if self.mode == "simulation":
            return self._simulation_data()

        elif self.mode == "hardware":
            return self._hardware_data()

    def _simulation_data(self):

        voltage = round(
            random.uniform(3.5, 4.2),
            2
        )

        current = round(
            random.uniform(-2.0, 2.0),
            2
        )

        temperature = round(
            random.uniform(24, 40),
            2
        )

        soc = round(
            ((voltage - 3.0) / 1.2) * 100,
            2
        )

        soc = max(
            0,
            min(100, soc)
        )

        soh = round(
            random.uniform(85, 100),
            2
        )

        is_charging = current > 0

        self.last_data = {
            "timestamp": datetime.now().isoformat(),
            "voltage": voltage,
            "current": current,
            "temperature": temperature,
            "soc": soc,
            "soh": soh,
            "is_charging": is_charging
        }

        return self.last_data

    def _hardware_data(self):

        """
        Future ESP32 Integration

        Expected ESP32 JSON:

        {
            "voltage":3.95,
            "current":1.25,
            "temperature":32.4
        }
        """

        try:

            # Replace this section later
            # with Serial / MQTT / WiFi code

            return self.last_data

        except Exception as e:

            print(
                f"Hardware Read Error: {e}"
            )

            return self.last_data

    def get_connection_status(self):

        if self.mode == "simulation":
            return {
                "connected": True,
                "source": "Simulator"
            }

        return {
            "connected": True,
            "source": "ESP32"
        }


if __name__ == "__main__":

    hardware = HardwareInterface()

    print("=" * 50)
    print("Hardware Interface Test")
    print("=" * 50)

    for _ in range(5):

        data = hardware.get_sensor_data()

        print(data)

    print("=" * 50)