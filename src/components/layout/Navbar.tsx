
import React, { useState, useEffect } from "react";
import { X, Menu, MoonStar, Sun } from "lucide-react";
import ButtonHover from "../ui/button-hover";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDarkMode ? "light" : "dark");
  };

  useEffect(() => {
    // Check for saved theme preference or prefer-color-scheme
    const darkModePreference = 
      localStorage.getItem("theme") === "dark" || 
      (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    
    setIsDarkMode(darkModePreference);
    
    if (darkModePreference) {
      document.documentElement.classList.add("dark");
    }

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { text: "Home", href: "#" },
    { text: "Features", href: "#features" },
    { text: "How It Works", href: "#how-it-works" },
    { text: "Pricing", href: "#pricing" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "py-3 backdrop-blur-card shadow-subtle"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container px-4 mx-auto flex justify-between items-center">
        <a href="#" className="text-xl font-semibold text-gray-900 dark:text-white">
          <span className="text-gradient">Career</span>Pathfinder
        </a>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 mr-2 text-gray-700 dark:text-gray-300"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun size={20} className="transition-all duration-200 hover:text-yellow-500" />
            ) : (
              <MoonStar size={20} className="transition-all duration-200 hover:text-purple-600" />
            )}
          </button>
          <button
            onClick={toggleMenu}
            className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          <ul className="flex space-x-1 mr-4">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleTheme}
            className="p-2 mr-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun size={20} className="transition-all duration-200 hover:text-yellow-500" />
            ) : (
              <MoonStar size={20} className="transition-all duration-200 hover:text-purple-600" />
            )}
          </button>
          <ButtonHover variant="primary">Get Started</ButtonHover>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 backdrop-blur-card border-t border-gray-200 dark:border-gray-800 shadow-subtle animate-fade-in">
            <ul className="flex flex-col py-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="block px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    onClick={toggleMenu}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
              <li className="px-4 py-3">
                <ButtonHover variant="primary" className="w-full">
                  Get Started
                </ButtonHover>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
