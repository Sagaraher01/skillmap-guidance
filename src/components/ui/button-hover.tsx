
import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ButtonHoverProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "primary" | "outline" | "secondary" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const ButtonHover = ({
  children,
  variant = "default",
  size = "md",
  className,
  ...props
}: ButtonHoverProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-purple-600 text-white hover:bg-purple-700 border-transparent";
      case "outline":
        return "bg-transparent hover:bg-purple-50 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400";
      case "secondary":
        return "bg-gray-100 text-gray-900 hover:bg-gray-200 border-transparent";
      case "ghost":
        return "bg-transparent hover:bg-gray-100 text-gray-800 border-transparent";
      case "link":
        return "bg-transparent text-purple-600 hover:text-purple-700 hover:underline border-transparent p-0";
      default:
        return "bg-purple-600 text-white hover:bg-purple-700 border-transparent";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "text-xs px-3 py-1.5";
      case "lg":
        return "text-base px-6 py-3";
      default:
        return "text-sm px-4 py-2";
    }
  };

  return (
    <Button
      className={cn(
        "relative transition-all duration-300 ease-out rounded-md font-medium border-2",
        "before:absolute before:inset-0 before:rounded-md before:bg-white before:bg-opacity-0 before:transition-colors",
        "active:scale-95",
        getVariantClasses(),
        getSizeClasses(),
        className
      )}
      {...props}
    >
      <span className="relative">{children}</span>
    </Button>
  );
};

export default ButtonHover;
