
import React from "react";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  content: string;
  author: string;
  role: string;
  image?: string;
}

const testimonials: Testimonial[] = [
  {
    content: "The career assessment was eye-opening. I always knew I loved science but wasn't sure which path to take. CareerPathfinder showed me options I never considered like biomedical engineering.",
    author: "Priya S.",
    role: "11th Grade Student",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=120&q=80",
  },
  {
    content: "As a parent, I was worried about my son's future. The detailed roadmap from CareerPathfinder gave us both clarity about college applications, entrance exams, and scholarships.",
    author: "Rajesh M.",
    role: "Parent",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=120&q=80",
  },
  {
    content: "Our school integrated CareerPathfinder last year, and it's been transformative. Students have more confidence in their choices, and parents appreciate the data-driven approach.",
    author: "Sarah J.",
    role: "School Counselor",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=120&q=80",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gray-50 dark:bg-gray-900/20 transform-gpu -z-10"></div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="mb-3 inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
            Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Hear from Our Users
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-balance">
            Discover how CareerPathfinder has helped students, parents, and educators make confident career decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={cn(
                "relative p-6 md:p-8 rounded-xl shadow-card backdrop-blur-card transition-all duration-300 hover:shadow-hover",
                "before:absolute before:inset-0 before:rounded-xl before:border before:border-gray-200 dark:before:border-gray-800 before:pointer-events-none",
                "flex flex-col h-full"
              )}
            >
              <Quote size={32} className="text-purple-200 dark:text-purple-900 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                "{testimonial.content}"
              </p>
              <div className="flex items-center mt-auto">
                {testimonial.image && (
                  <div className="mr-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
