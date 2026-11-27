import type { ComponentProps } from "react";

interface AuthInputProps extends ComponentProps<"input"> {
  error?: string;
}

function AuthInput({ className = "", error, ...props }: AuthInputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full group">
      <input
        {...props}
        className={`
          w-full p-4 rounded-2xl text-sm font-medium
          bg-base-surface-200 border transition-all duration-300
          text-base-text-100 placeholder:text-base-text-400
          disabled:opacity-40 disabled:cursor-not-allowed
          outline-none focus:ring-0 focus:outline-none
          
          ${
            error
              ? "border-base-error-500/50 focus:border-base-error bg-base-error-500/[0.02]"
              : "border-base-border-strong focus:border-base-primary focus:bg-base-surface-300"
          }
          
          ${className}
        `}
      />

      {error && (
        <p className="text-[9px] font-bold text-red-500/90 pl-2 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthInput;
