
import React from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import ButtonHover from "../ui/button-hover";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Product",
      links: [
        { text: "Assessment", href: "#" },
        { text: "Career Paths", href: "#" },
        { text: "AI Guidance", href: "#" },
        { text: "Future Planner", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { text: "Blog", href: "#" },
        { text: "Career Library", href: "#" },
        { text: "Success Stories", href: "#" },
        { text: "Videos", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "About Us", href: "#" },
        { text: "Careers", href: "#" },
        { text: "Contact", href: "#" },
        { text: "Privacy Policy", href: "#" },
      ],
    },
  ];

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <a href="#" className="inline-block text-xl font-semibold text-gray-900 dark:text-white mb-4">
              <span className="text-gradient">Career</span>Pathfinder
            </a>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
              Empowering students with AI-driven career guidance and personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row mb-2">
              <Input
                type="email"
                placeholder="Your email address"
                className="mb-2 sm:mb-0 sm:mr-2 bg-gray-50 border-gray-200"
              />
              <ButtonHover variant="primary">
                <span className="flex items-center">
                  Subscribe
                  <ArrowRight size={16} className="ml-1" />
                </span>
              </ButtonHover>
            </div>
            <p className="text-xs text-gray-500 mt-2 dark:text-gray-500">
              We'll never share your email address with third parties.
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
              {footerLinks.map((column, idx) => (
                <div key={idx}>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                    {column.title}
                  </h3>
                  <ul className="space-y-3">
                    {column.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <a
                          href={link.href}
                          className="text-sm text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 sm:mb-0">
            © {currentYear} CareerPathfinder. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
