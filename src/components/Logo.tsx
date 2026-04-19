import { cn } from "@/lib/utils";

interface LogoProps { className?: string; showText?: boolean }

export const Logo = ({ className, showText = true }: LogoProps) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-primary-foreground">
          <path d="M3 17l4-6 4 3 4-8 6 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="absolute inset-0 rounded-lg bg-gradient-primary opacity-50 blur-md -z-10" />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold text-sm tracking-tight">AlphaPulse</span>
          <span className="text-[10px] text-primary font-semibold tracking-widest">AI</span>
        </div>
      )}
    </div>
  );
};
