import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    children: ReactNode;
    className?: string;
}

export const Button = ({ variant = "primary", children, className = "", ...props }: ButtonProps) => {
    const baseStyles = "px-8 py-4 font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto";

    const variantStyles = {
        primary: "bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white shadow-lg shadow-brand-500/50 hover:shadow-xl hover:shadow-brand-500/60",
        secondary: "bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 hover:border-white/30",
        outline: "bg-transparent border-2 border-white/30 hover:border-white/50 text-white hover:bg-white/5"
    };

    return (
        <button
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
