
import React from "react";
import { cn } from "@/lib/utils";
import { ClipboardCheck, Search, LineChart, MessagesSquare } from "lucide-react";
import ButtonHover from "../ui/button-hover";
import ChatPreview from "../ui/chat-preview";

const steps = [
  {
    id: 1,
    title: "Complete the Assessment",
    description: "Take our comprehensive assessment to evaluate your skills, interests, personality and aptitude.",
    icon: <ClipboardCheck size={24} className="text-purple-600" />,
  },
  {
    id: 2,
    title: "Explore Career Matches",
    description: "Review AI-generated career matches that align with your unique profile and strengths.",
    icon: <Search size={24} className="text-purple-600" />,
  },
  {
    id: 3,
    title: "Analyze Data & Insights",
    description: "Compare career options with salary trends, growth projections, and required qualifications.",
    icon: <LineChart size={24} className="text-purple-600" />,
  },
  {
    id: 4,
    title: "Get Personalized Guidance",
    description: "Chat with our AI assistant and receive your detailed Future Planner with next steps.",
    icon: <MessagesSquare size={24} className="text-purple-600" />,
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-3 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
            Simple Process
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Your Journey to Career Clarity
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-balance">
            Our streamlined process helps you go from confusion to confidence in four easy steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={step.id} className="flex">
                  <div className="mr-4 flex-shrink-0">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30">
                      {step.icon}
                    </div>
                  </div>
                  <div className={cn(
                    "relative pb-12",
                    index !== steps.length - 1 ? "after:absolute after:left-[20px] after:top-10 after:bottom-0 after:w-px after:bg-gray-200 dark:after:bg-gray-700" : ""
                  )}>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-purple-600 font-mono text-sm font-semibold">{`0${step.id}`}</span>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-purple-100 dark:bg-purple-900/20 rounded-full opacity-30 filter blur-2xl"></div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-200 dark:bg-purple-800/20 rounded-full opacity-30 filter blur-3xl"></div>
            
            <div className="relative p-1 backdrop-blur-card rounded-xl shadow-card">
              <ChatPreview />
            </div>
          </div>
        </div>

        <div className="text-center">
          <ButtonHover variant="primary" size="lg">
            Try It Free
          </ButtonHover>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
