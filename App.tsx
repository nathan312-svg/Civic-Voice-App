import { useState } from "react";
import WelcomeScreen from "./WelcomeScreen";
import LoginScreen from "./LoginScreen";

type Screen = "welcome" | "login" | "home";

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");

  return (
    <div className="bg-[#021C3A] min-h-screen">
      {screen === "welcome" && (
        <WelcomeScreen
          onLogin={() => setScreen("login")}
          onSignUp={() => setScreen("login")}
        />
      )}

      {screen === "login" && (
        <LoginScreen onSubmit={() => setScreen("home")} />
      )}

      {screen === "home" && (
        <div className="text-white p-10 text-center text-3xl">
          Home Page Loaded Successfully 🎉
        </div>
      )}
    </div>
  );
}

