
import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ButtonHover from "../ui/button-hover";
import AnimatedGradient from "../ui/animated-gradient";

const Hero = () => {
  const benefits = [
    "AI-Personalized Career Guidance",
    "Smart Skill Assessment",
    "Future Roadmap Planning",
    "Expert Recommendations",
  ];

  return (
    <AnimatedGradient className="pt-32 pb-20 md:pb-28 md:pt-40 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 animate-fade-in">
            AI-Powered Career Guidance for Students
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 max-w-4xl leading-tight text-balance animate-slide-up">
            Discover Your Perfect Career Path with
            <span className="text-gradient"> AI-Precision</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10 text-balance animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Personalized career guidance for 10-12th grade students based on your skills, interests, and aptitude. Stop guessing, start planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <ButtonHover variant="primary" size="lg">
              <span className="flex items-center">
                Start Free Assessment
                <ArrowRight size={16} className="ml-2" />
              </span>
            </ButtonHover>
            <ButtonHover variant="outline" size="lg">
              Learn More
            </ButtonHover>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle2 size={18} className="text-purple-600 mr-2 flex-shrink-0" />
                <span className="text-sm md:text-base text-gray-700 dark:text-gray-300 text-left">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative mx-auto max-w-5xl rounded-xl overflow-hidden shadow-card backdrop-blur-card animate-fade-in">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-purple-700/5 pointer-events-none"></div>
          <div className="grid md:grid-cols-5 gap-6 p-6 md:p-10 relative">
            <div className="md:col-span-3 flex flex-col justify-center">
              <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-4 py-1.5 rounded-full text-xs font-semibold inline-block mb-3 self-start">
                Assessment Preview
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                Discover Your Unique Strengths
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Our AI-powered assessment identifies your natural abilities, personality traits, and interests to match you with career paths where you'll truly excel.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <ButtonHover>
                  Take Free Assessment
                </ButtonHover>
                <ButtonHover variant="outline">
                  How It Works
                </ButtonHover>
              </div>
            </div>
            <div className="md:col-span-2 flex items-center justify-center">
              <div className="w-full max-w-xs aspect-square bg-purple-50 dark:bg-gray-800 rounded-lg shadow-inner flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                  alt="Students working together" 
                  className="object-cover h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedGradient>
  );
};

export default Hero;
