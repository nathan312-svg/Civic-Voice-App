// src/WelcomeScreen.tsx
import React from "react";

type WelcomeScreenProps = {
  onLogin: () => void;
  onSignUp: () => void;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onLogin,
  onSignUp,
}) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#021c3a",
        color: "white",
      }}
    >
      <div style={{ maxWidth: 480, padding: "2rem" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>CivicVoice</h1>
        <p style={{ marginBottom: "1.5rem" }}>
          Submit and upvote political questions during government press events.
          Promote fairness, transparency, and public engagement in democracy.
        </p>

        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          <button
            onClick={onLogin}
            style={{
              padding: "0.75rem",
              borderRadius: 8,
              border: "none",
              background: "#c8102e",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login
          </button>

          <button
            onClick={onSignUp}
            style={{
              padding: "0.75rem",
              borderRadius: 8,
              border: "1px solid #c8102e",
              background: "transparent",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
