import { type ComponentProps, type ReactNode } from "react";

interface ButtonProps extends ComponentProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  error?: string;
}

function ActionButton({
  children,
  variant = "primary",
  className = "",
  error,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-base-primary text-base-text-50 hover:bg-base-primary-deep shadow-lg shadow-base-primary-soft border-transparent",
    outline:
      "border-base-border-strong text-base-text-100 hover:bg-base-surface-200 hover:border-base-primary/50",
    ghost:
      "text-base-text-400 hover:bg-base-surface-200 hover:text-base-text-50 border-transparent",
  };

  return (
    <div
      className={`flex flex-col gap-1 ${className.includes("w-full") ? "w-full" : ""}`}
    >
      {" "}
      <button
        {...props}
        className={`
          flex items-center justify-center gap-2
          py-3 px-4 rounded-2xl font-black text-sm
          transition-all duration-200 active:scale-95 
          disabled:opacity-40 disabled:cursor-not-allowed
          cursor-pointer border
          ${variants[variant]} 
          ${className}
        `}
      >
        {children}
      </button>
      {error && (
        <p className="text-[9px] font-bold text-red-500 text-center animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default ActionButton;
