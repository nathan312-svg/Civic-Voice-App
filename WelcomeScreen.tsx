import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { MessageSquarePlus, LogIn, UserPlus } from "lucide-react";

type WelcomeScreenProps = {
  onLogin: () => void;
  onSignUp: () => void;
};

export default function WelcomeScreen({ onLogin, onSignUp }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#021C3A] text-slate-50">
      <div className="w-full max-w-md px-6 py-10 space-y-8">
        {/* Logo + name */}
        <div className="flex flex-col items-center space-y-4">
          <div className="h-20 w-20 rounded-3xl bg-[#C8102E] flex items-center justify-center shadow-lg">
            <MessageSquarePlus className="w-10 h-10 text-white" />
          </div>

          <div className="text-center space-y-1">
            <p className="text-lg font-semibold tracking-wide">CivicVoice</p>
            <p className="text-sm text-slate-200">
              Empowering Citizens&apos; Voices
            </p>
          </div>
        </div>

        {/* Description card */}
        <Card className="bg-[#0F325F] border-none text-slate-50">
          <div className="p-6">
            <p className="text-sm leading-relaxed text-center">
              Submit and upvote political questions during government press
              events. Promote fairness, transparency, and public engagement
              in democracy.
            </p>
          </div>
        </Card>

        {/* Buttons */}
        <div className="space-y-3">
          <Button
            className="w-full bg-[#C8102E] hover:bg-[#a30d25] text-base font-semibold flex items-center justify-center gap-2"
            onClick={onLogin}
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </Button>

          <Button
            variant="outline"
            className="w-full bg-white text-[#021C3A] border-none text-base font-semibold flex items-center justify-center gap-2"
            onClick={onSignUp}
          >
            <UserPlus className="w-4 h-4" />
            <span>Sign Up</span>
          </Button>
        </div>

        {/* Footer tech stack */}
        <div className="mt-6 space-y-1 text-[11px] text-slate-300 text-center">
          <p>Frontend: React</p>
          <p>Backend: Node.js + Express</p>
          <p>Cloud: AWS / Firebase</p>
          <p>AI: OpenAI API</p>
        </div>
      </div>
    </div>
  );
}
