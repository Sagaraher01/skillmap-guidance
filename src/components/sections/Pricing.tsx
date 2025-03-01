
import React, { useState } from "react";
import { Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import ButtonHover from "../ui/button-hover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  const plans = [
    {
      name: "Free",
      description: "Basic career assessment",
      price: 0,
      features: [
        "Basic skill assessment",
        "Top 3 career matches",
        "Limited AI chat assistance",
        "Basic career insights",
      ],
      buttonText: "Start Free",
      popular: false,
    },
    {
      name: "Premium",
      description: "Complete career guidance",
      price: annual ? 999 : 499,
      features: [
        "Comprehensive assessment",
        "All career matches with rankings",
        "Unlimited AI chat assistance",
        "Detailed salary & trend insights",
        "Personalized Future Planner",
        "Educational pathway guidance",
        "3 counselor consultation sessions",
      ],
      buttonText: "Get Premium",
      popular: true,
    },
    {
      name: "School",
      description: "For educational institutions",
      price: "Custom",
      features: [
        "Bulk student assessments",
        "Administrator dashboard",
        "Progress tracking",
        "Career fair integrations",
        "API access & data exports",
        "Onboarding support",
        "Dedicated account manager",
      ],
      buttonText: "Contact Us",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-3 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
            Simple Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Choose Your Plan
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 text-balance">
            Affordable options for students, parents, and educational institutions.
          </p>

          <div className="flex items-center justify-center mb-12">
            <span className={cn(
              "text-sm mr-3",
              annual ? "text-gray-500" : "text-gray-900 dark:text-white font-medium"
            )}>
              Pay once
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                annual ? "bg-purple-600" : "bg-gray-200 dark:bg-gray-700"
              )}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 rounded-full bg-white transition-transform",
                  annual ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
            <span className={cn(
              "text-sm ml-3",
              annual ? "text-gray-900 dark:text-white font-medium" : "text-gray-500"
            )}>
              Annual{" "}
              <span className="text-purple-600 text-xs font-semibold">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={cn(
                "relative rounded-xl overflow-hidden transition-all duration-300",
                plan.popular
                  ? "shadow-card hover:shadow-hover border-2 border-purple-200 dark:border-purple-900/30 lg:scale-105"
                  : "shadow-subtle hover:shadow-card border border-gray-200 dark:border-gray-800"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-semibold px-3 py-1">
                  Most Popular
                </div>
              )}
              <div className="p-6 lg:p-8 backdrop-blur-card">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                  {plan.description}
                </p>
                <div className="mb-6">
                  {typeof plan.price === "number" ? (
                    <>
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        ₹{plan.price}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-gray-500 text-sm ml-1">one-time</span>
                      )}
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                  )}
                </div>
                <ButtonHover
                  variant={plan.popular ? "primary" : "outline"}
                  className="w-full mb-6"
                >
                  {plan.buttonText}
                </ButtonHover>
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check size={18} className="text-purple-600 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 rounded-xl border border-gray-200 dark:border-gray-800 backdrop-blur-card shadow-subtle max-w-3xl mx-auto">
          <div className="flex items-start">
            <Info size={24} className="text-purple-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Need a custom solution?
              </h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We offer customized plans for schools, colleges, and educational NGOs. Contact us for special pricing and features tailored to your institution's needs.
              </p>
              <ButtonHover variant="outline">
                Contact Sales Team
              </ButtonHover>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
