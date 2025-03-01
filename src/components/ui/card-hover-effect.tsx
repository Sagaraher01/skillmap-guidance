
import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CardHoverEffectProps {
  items: {
    title: string;
    description: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}

export const CardHoverEffect = ({ items, className }: CardHoverEffectProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-10",
        className
      )}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          className="relative group block p-6 h-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div
            className={cn(
              "absolute inset-0 rounded-xl bg-white border border-gray-200 shadow-subtle transition-all duration-300",
              "dark:bg-gray-950 dark:border-gray-800",
              hoveredIndex === idx
                ? "shadow-hover scale-[1.02]"
                : "shadow-card scale-100"
            )}
          />
          <div className="relative h-full flex flex-col">
            <div className="flex items-center mb-4">
              {item.icon && (
                <div
                  className={cn(
                    "p-2 rounded-lg text-purple-600 bg-purple-100 mr-3",
                    "transition-all duration-300",
                    hoveredIndex === idx
                      ? "bg-purple-100 text-purple-600"
                      : "text-purple-500 bg-purple-50"
                  )}
                >
                  {item.icon}
                </div>
              )}
              <h3
                className={cn(
                  "text-lg font-semibold",
                  "transition-colors duration-300",
                  hoveredIndex === idx
                    ? "text-purple-600"
                    : "text-gray-900 dark:text-white"
                )}
              >
                {item.title}
              </h3>
            </div>
            <p
              className={cn(
                "text-sm text-gray-500 dark:text-gray-400",
                "transition-colors duration-300",
                hoveredIndex === idx && "text-gray-600 dark:text-gray-300"
              )}
            >
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardHoverEffect;
