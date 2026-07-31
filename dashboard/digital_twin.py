from datetime import datetime


class BatteryDigitalTwin:
    """
    Advanced Battery Digital Twin
    """

    def __init__(self):

        self.capacity = 2600  # mAh

        self.current_soc = 100.0
        self.current_soh = 100.0

        self.current_voltage = 3.7
        self.current_current = 0.0
        self.current_temp = 25.0

        self.cycle_count = 0

        self.internal_resistance = 0.05

        self.predicted_temp = 25.0
        self.predicted_soc = 100.0

        self.twin_accuracy = 100.0

    # ----------------------------------------
    # Update Twin
    # ----------------------------------------

    def update_with_sensor_data(
        self,
        voltage,
        current,
        temp
    ):

        self.current_voltage = voltage
        self.current_current = current
        self.current_temp = temp

        self.cycle_count += 1

        self.update_soc()
        self.update_soh()
        self.update_internal_resistance()

        self.predict_future_state()

        self.calculate_twin_accuracy(
    self.current_temp
)

        return self.get_status()

    # ----------------------------------------
    # SOC Estimation
    # ----------------------------------------

    def update_soc(self):

        soc = (
            (self.current_voltage - 3.0)
            /
            (4.2 - 3.0)
        ) * 100

        self.current_soc = max(
            0,
            min(100, soc)
        )

    # ----------------------------------------
    # SOH Estimation
    # ----------------------------------------

    def update_soh(self):

        self.cycle_count += 1

        degradation = (
            self.cycle_count * 0.02
        )

        self.current_soh = max(
            70,
            100 - degradation
        )

    # ----------------------------------------
    # Internal Resistance
    # ----------------------------------------

    def update_internal_resistance(self):

        self.internal_resistance = (
            0.05
            +
            ((100 - self.current_soh) * 0.002)
        )

    # ----------------------------------------
    # Future Prediction
    # ----------------------------------------

    def predict_future_state(self):

        temp_rise = (
            abs(self.current_current)
            *
            self.internal_resistance
            *
            3
        )

        self.predicted_temp = (
            self.current_temp
            +
            temp_rise
        )

        self.predicted_soc = max(
            0,
            self.current_soc - 2
        )

        return {

            "future_temp":
                round(
                    self.predicted_temp,
                    2
                ),

            "future_soc":
                round(
                    self.predicted_soc,
                    2
                )
        }

    # ----------------------------------------
    # Anomaly Detection
    # ----------------------------------------

    def detect_anomaly(
        self,
        actual_temp
    ):

        difference = abs(
            actual_temp -
            self.predicted_temp
        )

        return difference > 5

    # ----------------------------------------
    # Twin Accuracy
    # ----------------------------------------

    def calculate_twin_accuracy(
        self,
        actual_temp
    ):

        error = abs(
            actual_temp -
            self.predicted_temp
        )

        accuracy = max(
            0,
            100 - (error * 5)
        )

        self.twin_accuracy = accuracy

        return round(
            accuracy,
            2
        )

    # ----------------------------------------
    # Thermal Risk
    # ----------------------------------------

    def estimate_thermal_risk(self):

        if self.current_temp < 35:
            return "LOW"

        elif self.current_temp < 45:
            return "MEDIUM"

        else:
            return "HIGH"

    # ----------------------------------------
    # Remaining Useful Life
    # ----------------------------------------

    def estimate_rul(self):

        if self.current_soh <= 80:
            return 0

        remaining_health = (
            self.current_soh - 80
        )

        rul_days = (
            remaining_health * 20
        )

        return int(rul_days)

    # ----------------------------------------
    # Full Status
    # ----------------------------------------

    def get_status(self):

        return {

            "timestamp":
                datetime.now().isoformat(),

            "soc":
                round(
                    self.current_soc,
                    2
                ),

            "soh":
                round(
                    self.current_soh,
                    2
                ),

            "temperature":
                round(
                    self.current_temp,
                    2
                ),

            "voltage":
                round(
                    self.current_voltage,
                    2
                ),

            "current":
                round(
                    self.current_current,
                    2
                ),

            "internal_resistance":
                round(
                    self.internal_resistance,
                    4
                ),

            "predicted_temp":
                round(
                    self.predicted_temp,
                    2
                ),

            "predicted_soc":
                round(
                    self.predicted_soc,
                    2
                ),

            "thermal_risk":
                self.estimate_thermal_risk(),

            "rul_days":
                self.estimate_rul(),

            "twin_accuracy":
                round(
                    self.twin_accuracy,
                    2
                )
        }


# ----------------------------------------
# Test
# ----------------------------------------

if __name__ == "__main__":

    twin = BatteryDigitalTwin()

    test_data = [

        (3.8, 2.0, 30),

        (3.9, 1.8, 33),

        (4.0, 1.2, 36),

        (4.1, 0.8, 40),

        (3.7, -1.5, 45)

    ]

    print("=" * 60)
    print("DIGITAL TWIN TEST")
    print("=" * 60)

    for voltage, current, temp in test_data:

        status = twin.update_with_sensor_data(
            voltage,
            current,
            temp
        )

        print("\nStatus")
        print(status)