// src/App.tsx
import React, { useState } from "react";
import WelcomeScreen from "./WelcomeScreen";
import LoginScreen from "./LoginScreen";

type Screen = "welcome" | "login" | "home";

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>("welcome");

  return (
    <div>
      {screen === "welcome" && (
        <WelcomeScreen
          onLogin={() => setScreen("login")}
          onSignUp={() => setScreen("login")}
        />
      )}

      {screen === "login" && (
        <LoginScreen
          onSubmit={() => setScreen("home")}
        />
      )}

      {screen === "home" && (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#021c34",
            color: "white",
          }}
        >
          <h1>Home Page Loaded Successfully 🎉</h1>
        </div>
      )}
    </div>
  );
};

export default App;
