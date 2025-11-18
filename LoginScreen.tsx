import { useState } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";

type LoginScreenProps = {
  onSubmit: () => void; // when login succeeds, we’ll go to home
};

export default function LoginScreen({ onSubmit }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#001B33] text-white p-6">
      <div className="w-full max-w-md space-y-6">
        <h2 className="text-center text-xl font-semibold">Login</h2>

        <Card className="bg-[#0F325F] p-6 space-y-4">
          <input
            placeholder="Email"
            className="w-full bg-white text-black p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white text-black p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            className="w-full bg-[#C8102E] hover:bg-[#9e0f25]"
            onClick={() => onSubmit()}
          >
            Login
          </Button>
        </Card>
      </div>
    </div>
  );
}
