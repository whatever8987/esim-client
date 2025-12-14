import React from 'react';
import { cn } from "@/lib/utils";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  iconSrc?: string;
  ariaLabel?: string;
  variant?: string;
}

export const IconButton = ({ icon, iconSrc, ariaLabel, variant, className, ...props }: IconButtonProps) => {
  return (
    <button
      className={cn("p-2 rounded-full hover:bg-gray-100 transition-colors", variant, className)}
      aria-label={ariaLabel}
      {...props}
    >
      {icon ? icon : iconSrc ? <img src={iconSrc} alt={ariaLabel || "icon"} className="w-6 h-6" /> : null}
    </button>
  );
};
