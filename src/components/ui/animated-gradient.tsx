
import React from "react";

interface AnimatedGradientProps {
  className?: string;
  children?: React.ReactNode;
}

const AnimatedGradient = ({ className, children }: AnimatedGradientProps) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none animate-background-shimmer"
        style={{
          backgroundImage:
            "linear-gradient(60deg, rgba(200, 200, 255, 0), rgba(139, 92, 246, 0.2), rgba(200, 200, 255, 0))",
          backgroundSize: "400% 400%",
        }}
      />
      {children}
    </div>
  );
};

export default AnimatedGradient;
