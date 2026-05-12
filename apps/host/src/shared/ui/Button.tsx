import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variantStyles = {
  primary:
    "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md hover:from-primary-400 hover:to-primary-500 hover:shadow-lg hover:shadow-primary-950/30 active:scale-[0.98]",
  secondary:
    "bg-surface-800 text-surface-200 border border-surface-700 hover:bg-surface-700 hover:border-surface-600 active:scale-[0.98]",
  ghost:
    "text-surface-400 hover:text-surface-200 hover:bg-surface-800/50",
} as const;

const sizeStyles = {
  sm: "h-8 px-3 text-xs rounded-md gap-1.5",
  md: "h-10 px-5 text-sm rounded-lg gap-2",
  lg: "h-12 px-7 text-base rounded-xl gap-2.5",
} as const;

/**
 * Button — Shared UI Component
 * FSD Layer: shared/ui
 */
export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200 focus-visible:ring-2
        focus-visible:ring-primary-400 focus-visible:ring-offset-2
        focus-visible:ring-offset-surface-900
        disabled:pointer-events-none disabled:opacity-50
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
