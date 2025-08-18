import React, { useEffect, useState } from "react";
import {
  Github,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Star,
  Zap,
  Shield,
  Target,
} from "lucide-react";

// ✅ Reusable Counter Component
const Counter = ({
  end,
  duration = 2000,
  suffix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-800 via-blue-900 to-gray-900 rounded-t-3xl overflow-hidden text-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-green-500 to-blue-500"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="decorative-blob absolute top-10 right-20 w-32 h-32"></div>
        <div className="decorative-blob absolute bottom-10 left-20 w-40 h-40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="flex items-center justify-center space-x-3 sm:space-x-4 text-2xl sm:text-3xl lg:text-4xl font-black mb-4 sm:mb-6">
            <img
              src="/noo.png"
              alt="noBound Brand Logo"
              className="w-32 sm:w-40 lg:w-48 object-contain hover:scale-110 transition-all duration-300 cursor-pointer"
            />
          </div>
          <p className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Your personal interview preparation companion.
            <br />
            <span className="text-green-400 font-semibold">
              Build confidence and ace your interviews! 🎯
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 lg:mb-16">
          <div className="group text-center hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 border border-blue-400/30 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-400/20 transition-all duration-300">
              <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-blue-400 group-hover:text-blue-300 transition-colors" />
            </div>
            <h3 className="font-bold text-white mb-2 sm:mb-3 text-lg sm:text-xl group-hover:text-blue-300 transition-colors">
              Instant Feedback
            </h3>
            <p className="text-gray-400 text-sm sm:text-base group-hover:text-gray-300 transition-colors">
              Get immediate guidance on your practice
            </p>
          </div>

          <div className="group text-center hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 border border-green-400/30 group-hover:border-green-400/60 group-hover:shadow-lg group-hover:shadow-green-400/20 transition-all duration-300">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-green-400 group-hover:text-green-300 transition-colors" />
            </div>
            <h3 className="font-bold text-white mb-2 sm:mb-3 text-lg sm:text-xl group-hover:text-green-300 transition-colors">
              Safe Practice
            </h3>
            <p className="text-gray-400 text-sm sm:text-base group-hover:text-gray-300 transition-colors">
              Learn without pressure or judgment
            </p>
          </div>

          <div className="group text-center hover:scale-105 transition-all duration-300 cursor-pointer sm:col-span-2 lg:col-span-1">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 border border-blue-400/30 group-hover:border-purple-400/60 group-hover:shadow-lg group-hover:shadow-purple-400/20 transition-all duration-300">
              <Target className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400 group-hover:text-purple-300 transition-colors" />
            </div>
            <h3 className="font-bold text-white mb-2 sm:mb-3 text-lg sm:text-xl group-hover:text-purple-300 transition-colors">
              Personalized Coaching
            </h3>
            <p className="text-gray-400 text-sm sm:text-base group-hover:text-gray-300 transition-colors">
              Tailored guidance for your learning style
            </p>
          </div>
        </div>

        {/* Stats Section with Animated Counters */}
        <div className="bg-gradient-to-r from-gray-700/50 to-gray-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-600/30 mb-12 lg:mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <div className="text-center group hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-green-400 mb-2 group-hover:text-green-300 transition-colors">
                <Counter end={50000} suffix="+" />
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base group-hover:text-white transition-colors">
                Successful Interview Preps
              </div>
            </div>

            <div className="text-center group hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-blue-400 mb-2 group-hover:text-blue-300 transition-colors">
                <Counter end={1} duration={1000} />s
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base group-hover:text-white transition-colors">
                Average Feedback Time
              </div>
            </div>

            <div className="text-center group hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-purple-400 mb-2 group-hover:text-purple-300 transition-colors">
                <Counter end={95} suffix="%" />
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base group-hover:text-white transition-colors">
                Interview Success Rate
              </div>
            </div>

            <div className="text-center group hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">
                <Counter end={24} suffix="/7" />
              </div>
              <div className="text-gray-300 text-xs sm:text-sm lg:text-base group-hover:text-white transition-colors">
                Practice Available
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8 sm:pt-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2 text-gray-400 text-sm sm:text-base">
              <span>© 2025 noBound. Build for Fun</span>
              <div className="flex items-center space-x-2">
                <span>by</span>
                <a
                  href="https://github.com/anonymousknight07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-green-400 transition-all duration-300 font-semibold hover:scale-105 inline-flex items-center space-x-1 group"
                >
                  <span>Akshat</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4 sm:space-x-6">
              <a
                href="https://akshath.vercel.app/blog/the-story-behind-nobound"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-300 bg-gray-700/50 hover:bg-gray-600/50 px-4 py-2 rounded-full border border-gray-600/30 hover:border-gray-500/50 hover:scale-105"
              >
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-sm sm:text-base">
                  Follow the journey
                </span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>

              <button className="group flex items-center space-x-2 text-gray-400 hover:text-yellow-400 transition-all duration-300 bg-gray-700/50 hover:bg-yellow-500/10 px-4 py-2 rounded-full border border-gray-600/30 hover:border-yellow-400/30 hover:scale-105">
                <a
                  href="https://github.com/anonymousknight07/noBound"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-300 bg-gray-700/50 hover:bg-gray-600/50 px-4 py-2 rounded-full border border-gray-600/30 hover:border-gray-500/50 hover:scale-105"
                >
                  <Star className="w-5 h-5 group-hover:scale-110 group-hover:fill-current transition-all" />
                  <span className="font-medium text-sm sm:text-base">
                    Star us
                  </span>
                </a>
              </button>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-green-400/20 hover:border-green-400/40 transition-all duration-300 group cursor-pointer">
              <Sparkles className="w-4 h-4 text-green-400 group-hover:animate-spin" />
              <p className="text-gray-400 text-xs sm:text-sm group-hover:text-gray-300 transition-colors">
                <span className="text-green-400 font-semibold">Note:</span> This
                tool is designed for interview preparation and skill building.
                Practice responsibly and use it to genuinely improve your coding
                abilities! 🎯
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
