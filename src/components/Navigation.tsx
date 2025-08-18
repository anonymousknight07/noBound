import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="flex items-center justify-between px-6 py-3 
          fixed top-4 left-1/2 -translate-x-1/2 z-50
          w-[95%] sm:w-[92%] md:w-[85%] lg:w-[75%] 
          rounded-2xl
          backdrop-blur-xl bg-white/10 border border-white/20 
          shadow-lg"
      >
        {/* Logo - NOT rounded */}
        <div className="flex items-center">
          <img
            src="/ico.png"
            alt="noBound Logo"
            className="h-8 sm:h-10 md:h-12 object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10 font-medium">
          <a
            href="#how-it-works"
            className="text-gray-800 hover:text-cyan-500 transition text-sm lg:text-base"
          >
            How it works
          </a>
          <a
            href="#use-cases"
            className="text-gray-800 hover:text-cyan-500 transition text-sm lg:text-base"
          >
            Practice scenarios
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
        >
          {isMenuOpen ? (
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
        </button>

        {/* CTA Button */}
        <div className="hidden sm:block md:hidden lg:block">
          <a
            href="https://akshath.vercel.app/blog/the-story-behind-nobound"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full relative overflow-hidden font-semibold text-xs sm:text-sm
                bg-gradient-to-r from-cyan-500 via-black to-cyan-400 text-white shadow-md
                hover:shadow-[0_0_15px_rgba(0,224,252,0.6)]
                hover:scale-105 transition-all duration-300"
            >
              <span className="hidden lg:inline">Follow the Journey</span>
              <span className="lg:hidden">Follow</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 inline ml-1 sm:ml-2" />
            </button>
          </a>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          <div
            className="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm 
            bg-white/10 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/20 p-6 text-white"
          >
            <div className="space-y-4">
              <a
                href="#how-it-works"
                className="block py-2 sm:py-3 px-3 sm:px-4 rounded-lg hover:bg-white/10 transition text-sm sm:text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                How it works
              </a>
              <a
                href="#use-cases"
                className="block py-2 sm:py-3 px-3 sm:px-4 rounded-lg hover:bg-white/10 transition text-sm sm:text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Practice scenarios
              </a>
              <div className="pt-3 sm:pt-4 border-t border-white/20">
                <a
                  href="https://github.com/anonymousknight07"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <button
                    className="w-full px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base
                    bg-gradient-to-r from-cyan-500 via-black to-cyan-400 text-white shadow-md
                    hover:scale-105 transition-all duration-300"
                  >
                    Follow the Journey
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 inline ml-2" />
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
