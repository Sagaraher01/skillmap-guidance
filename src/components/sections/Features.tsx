
import React from "react";
import CardHoverEffect from "../ui/card-hover-effect";
import { Brain, Target, PieChart, MessageSquare, FileText, Lightbulb } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "Psychometric Tests",
      description: "AI evaluates cognitive, personality, and aptitude traits to understand your natural abilities.",
      icon: <Brain size={24} />,
    },
    {
      title: "Smart Recommendations",
      description: "Get the best career paths based on your unique strengths, interests, and personality profile.",
      icon: <Target size={24} />,
    },
    {
      title: "Data-Driven Insights",
      description: "Compare different career fields with salary trends and future scope based on real industry data.",
      icon: <PieChart size={24} />,
    },
    {
      title: "AI Career Assistant",
      description: "Chat with our Career Pathfinder AI to get immediate answers to all your career questions.",
      icon: <MessageSquare size={24} />,
    },
    {
      title: "Future Planner Report",
      description: "Receive a detailed roadmap with step-by-step guidance for your chosen career path.",
      icon: <FileText size={24} />,
    },
    {
      title: "Educational Guidance",
      description: "Get recommendations for degrees, scholarships, entrance exams, and admissions requirements.",
      icon: <Lightbulb size={24} />,
    },
  ];

  return (
    <section id="features" className="section-padding relative">
      <div className="absolute inset-0 bg-gray-50 dark:bg-gray-900/20 -skew-y-3 transform-gpu -z-10"></div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-3 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
            Powerful Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Everything You Need for Career Success
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-balance">
            Our AI-powered platform combines multiple tools to give you the most accurate and personalized career guidance possible.
          </p>
        </div>

        <CardHoverEffect items={features} />
      </div>
    </section>
  );
};

export default Features;
