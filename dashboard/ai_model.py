from sklearn.ensemble import RandomForestRegressor
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler

import numpy as np
import joblib
import os


class BatteryAIModel:

    def __init__(self):

        self.soc_model = RandomForestRegressor(
            n_estimators=200,
            random_state=42
        )

        self.soh_model = RandomForestRegressor(
            n_estimators=200,
            random_state=42
        )

        self.rul_model = RandomForestRegressor(
            n_estimators=200,
            random_state=42
        )

        self.anomaly_model = IsolationForest(
    n_estimators=200,
    contamination=0.03,
    random_state=42
)

        self.scaler = StandardScaler()

        self.is_trained = False

    # ----------------------------------------
    # Synthetic Training Dataset
    # ----------------------------------------

    def generate_training_data(
        self,
        samples=3000
    ):

        X = []

        y_soc = []
        y_soh = []
        y_rul = []

        for _ in range(samples):

            voltage = np.random.uniform(3.0, 4.2)

            current = np.random.uniform(
                -3.0,
                3.0
            )

            temperature = np.random.uniform(
                20,
                55
            )

            cycle_count = np.random.uniform(
                0,
                1500
            )

            internal_resistance = np.random.uniform(
                0.05,
                0.20
            )

            X.append([
                voltage,
                current,
                temperature,
                cycle_count,
                internal_resistance
            ])

            soc = (
                (voltage - 3.0)
                /
                (4.2 - 3.0)
            ) * 100

            soc = max(
                0,
                min(100, soc)
            )

            soh = max(
                70,
                100 - (cycle_count * 0.02)
            )

            rul = max(
                0,
                (soh - 80) * 20
            )

            y_soc.append(soc)
            y_soh.append(soh)
            y_rul.append(rul)

        return (
            np.array(X),
            np.array(y_soc),
            np.array(y_soh),
            np.array(y_rul)
        )

    # ----------------------------------------
    # Training
    # ----------------------------------------

    def train(self):

        print("Generating Training Data...")

        (
            X,
            y_soc,
            y_soh,
            y_rul
        ) = self.generate_training_data()

        X_scaled = self.scaler.fit_transform(X)

        print("Training SOC Model...")
        self.soc_model.fit(
            X_scaled,
            y_soc
        )

        print("Training SOH Model...")
        self.soh_model.fit(
            X_scaled,
            y_soh
        )

        print("Training RUL Model...")
        self.rul_model.fit(
            X_scaled,
            y_rul
        )

        print("Training Anomaly Model...")
        self.anomaly_model.fit(
            X_scaled
        )

        self.is_trained = True

        print("✅ AI Training Complete")

    # ----------------------------------------
    # Prediction
    # ----------------------------------------

    def predict(
        self,
        voltage,
        current,
        temperature,
        cycle_count,
        internal_resistance
    ):

        if not self.is_trained:
            return None

        X = np.array([[
            voltage,
            current,
            temperature,
            cycle_count,
            internal_resistance
        ]])

        X_scaled = self.scaler.transform(X)

        soc = self.soc_model.predict(
            X_scaled
        )[0]

        soh = self.soh_model.predict(
            X_scaled
        )[0]

        rul = self.rul_model.predict(
            X_scaled
        )[0]

        anomaly = self.anomaly_model.predict(
            X_scaled
        )[0]

        return {

            "SOC":
                round(
                    max(0, min(100, soc)),
                    2
                ),

            "SOH":
                round(
                    max(0, min(100, soh)),
                    2
                ),

            "RUL_days":
                round(
                    max(0, rul),
                    0
                ),

            "Anomaly":
                "YES"
                if anomaly == -1
                else "NO"
        }

    # ----------------------------------------
    # Battery Risk Score
    # ----------------------------------------

    def battery_risk_score(
        self,
        temperature,
        soh
    ):

        score = 0

        if temperature > 45:
            score += 50

        elif temperature > 35:
            score += 20

        if soh < 85:
            score += 30

        elif soh < 90:
            score += 10

        return min(score, 100)

    # ----------------------------------------
    # Save Models
    # ----------------------------------------

    def save_models(
        self,
        folder="models"
    ):

        os.makedirs(
            folder,
            exist_ok=True
        )

        joblib.dump(
            self.soc_model,
            f"{folder}/soc_model.pkl"
        )

        joblib.dump(
            self.soh_model,
            f"{folder}/soh_model.pkl"
        )

        joblib.dump(
            self.rul_model,
            f"{folder}/rul_model.pkl"
        )

        joblib.dump(
            self.anomaly_model,
            f"{folder}/anomaly_model.pkl"
        )

        joblib.dump(
            self.scaler,
            f"{folder}/scaler.pkl"
        )

        print(
            "✅ Models Saved"
        )


# ----------------------------------------
# Test
# ----------------------------------------

if __name__ == "__main__":

    ai = BatteryAIModel()

    ai.train()

    result = ai.predict(

        voltage=3.95,

        current=1.8,

        temperature=34,

        cycle_count=120,

        internal_resistance=0.06

    )

    print("\nPrediction Result")
    print(result)

    risk = ai.battery_risk_score(
        temperature=34,
        soh=result["SOH"]
    )

    print(
        f"\nBattery Risk Score: {risk}/100"
    )

    ai.save_models()