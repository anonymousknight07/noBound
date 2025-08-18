import React, { useState } from "react";
import {
  Keyboard,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Eye,
  Camera,
  RotateCcw,
  Zap,
  Power,
  Settings,
  Trash2,
} from "lucide-react";
import { Compare } from "./ui/compare";

const ShortcutsSection = () => {
  const [viewMode, setViewMode] = useState<"comparison" | "simple">(
    "comparison"
  );

  const shortcuts = [
    {
      title: "Toggle Visibility",
      windows: "Ctrl + B",
      mac: "⌘ + B",
      description: "Show or hide the noBound interface",
      icon: Eye,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "Take Screenshot",
      windows: "Ctrl + H",
      mac: "⌘ + H",
      description: "Capture your screen for AI analysis",
      icon: Camera,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "Delete Last Screenshot",
      windows: "Ctrl + L",
      mac: "⌘ + L",
      description: "Remove the most recent screenshot",
      icon: Trash2,
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50 to-red-100",
    },
    {
      title: "Process Screenshot",
      windows: "Ctrl + Enter",
      mac: "⌘ + Enter",
      description: "Send screenshot to AI for analysis",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-100",
    },
    {
      title: "Reset View",
      windows: "Ctrl + R",
      mac: "⌘ + R",
      description: "Reset the interface to default state",
      icon: RotateCcw,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Toggle Mode",
      windows: "Ctrl + M",
      mac: "⌘ + M",
      description: "Switch between different AI modes",
      icon: Settings,
      color: "from-indigo-500 to-indigo-600",
      bgColor: "from-indigo-50 to-indigo-100",
    },
    {
      title: "Toggle Solution Type",
      windows: "Ctrl + T",
      mac: "⌘ + T",
      description: "Change the type of solution provided",
      icon: Sparkles,
      color: "from-cyan-500 to-cyan-600",
      bgColor: "from-cyan-50 to-cyan-100",
    },
    {
      title: "Quit App",
      windows: "Ctrl + Q",
      mac: "⌘ + Q",
      description: "Exit the noBound application",
      icon: Power,
      color: "from-gray-500 to-gray-600",
      bgColor: "from-gray-50 to-gray-100",
    },
  ];

  const createShortcutImage = (shortcut: any, platform: "windows" | "mac") => {
    const keys = platform === "windows" ? shortcut.windows : shortcut.mac;
    const platformName = platform === "windows" ? "Windows" : "macOS";
    const bgColor = platform === "windows" ? "#0078d4" : "#007aff";
    const lightBg = platform === "windows" ? "#e3f2fd" : "#e8f4fd";

    return `data:image/svg+xml,${encodeURIComponent(`
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg-${platform}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColor};stop-opacity:0.05" />
            <stop offset="100%" style="stop-color:${bgColor};stop-opacity:0.1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-${platform})" rx="20"/>
        
        <!-- Platform indicator -->
        <rect x="20" y="20" width="80" height="24" fill="${lightBg}" rx="12"/>
        <text x="60" y="35" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="${bgColor}">${platformName}</text>
        
        <!-- Title -->
        <text x="200" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="600" fill="#1f2937">${shortcut.title}</text>
        
        <!-- Shortcut keys -->
        <rect x="100" y="120" width="200" height="60" fill="${bgColor}" rx="12"/>
        <text x="200" y="155" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="700" fill="white">${keys}</text>
        
        <!-- Description -->
        <text x="200" y="220" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#6b7280">${shortcut.description}</text>
      </svg>
    `)}`;
  };

  return (
    <section className="px-4 sm:px-8 min-h-screen py-12 sm:py-20 flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="decorative-blob absolute top-20 right-20 w-64 h-64 opacity-10"></div>
        <div className="decorative-blob absolute bottom-20 left-20 w-80 h-80 opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-20">
          <div className="mb-4 sm:mb-6 bounce-in">
            <span className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-700 text-xs sm:text-sm font-semibold border border-blue-200">
              <Keyboard className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-blue-900" />
              Master the Shortcuts
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight mb-4 sm:mb-6 lg:mb-8 scroll-watcher">
            <span className="gradient-text-primary block mb-1 sm:mb-2">
              Lightning Fast
            </span>
            <span className="gradient-text-fun text-2xl sm:text-3xl md:text-4xl lg:text-6xl block">
              Commands!
            </span>
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-gray-800">
              ⚡
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8">
            <span className="text-blue-600 font-semibold">
              Master these shortcuts
            </span>{" "}
            and become a
            <span className="text-green-600 font-semibold"> coding ninja!</span>
            <br />
            <span className="text-gray-700">
              Works on both Windows and macOS 🚀
            </span>
          </p>

          {/* View Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8 sm:mb-12">
            <span className="text-sm sm:text-base text-gray-600 font-medium">
              View Mode:
            </span>
            <button
              onClick={() =>
                setViewMode(viewMode === "comparison" ? "simple" : "comparison")
              }
              className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group"
            >
              {viewMode === "comparison" ? (
                <ToggleRight className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 group-hover:scale-110 transition-transform" />
              ) : (
                <ToggleLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:scale-110 transition-transform" />
              )}
              <span className="text-sm sm:text-base font-semibold text-gray-700">
                {viewMode === "comparison" ? "Comparison View" : "Simple View"}
              </span>
            </button>
          </div>
        </div>

        {viewMode === "comparison" ? (
          // Comparison View
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4">
            {shortcuts.map((shortcut, index) => {
              const IconComponent = shortcut.icon;
              return (
                <div
                  key={shortcut.title}
                  className="group bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-500 interactive-card scroll-watcher relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Animated background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${shortcut.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
                  ></div>

                  <div className="relative z-10">
                    <div className="flex items-center mb-4 sm:mb-6">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${shortcut.color} rounded-xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}
                      >
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-800 leading-tight group-hover:text-gray-900 transition-colors">
                        {shortcut.title}
                      </h3>
                    </div>

                    <div className="mb-4 sm:mb-6">
                      <Compare
                        firstImage={createShortcutImage(shortcut, "windows")}
                        secondImage={createShortcutImage(shortcut, "mac")}
                        firstImageClassName="object-cover"
                        secondImageClassname="object-cover"
                        className="h-28 sm:h-32 lg:h-40 w-full rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                        slideMode="hover"
                        showHandlebar={true}
                      />
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center group-hover:text-gray-700 transition-colors">
                      {shortcut.description}
                    </p>

                    {/* Hover effect indicator */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Enhanced Simple View
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4">
            {shortcuts.map((shortcut, index) => {
              const IconComponent = shortcut.icon;
              return (
                <div
                  key={shortcut.title}
                  className="group bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-500 interactive-card scroll-watcher relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Animated background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${shortcut.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
                  ></div>

                  <div className="relative z-10">
                    <div className="flex items-center mb-4 sm:mb-6">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${shortcut.color} rounded-xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}
                      >
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-800 leading-tight group-hover:text-gray-900 transition-colors">
                        {shortcut.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 sm:mb-6 group-hover:text-gray-700 transition-colors">
                      {shortcut.description}
                    </p>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-center justify-between bg-blue-50/80 group-hover:bg-blue-100/80 rounded-lg px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-300">
                        <span className="text-xs sm:text-sm font-medium text-blue-600 flex items-center flex-shrink-0">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          Windows:
                        </span>
                        <kbd className="px-2 sm:px-3 py-1 sm:py-2 bg-blue-100 group-hover:bg-blue-200 text-blue-700 rounded text-xs sm:text-sm font-mono border border-blue-200 group-hover:border-blue-300 transition-all duration-300 shadow-sm ml-2 flex-shrink-0">
                          {shortcut.windows}
                        </kbd>
                      </div>
                      <div className="flex items-center justify-between bg-gray-50/80 group-hover:bg-gray-100/80 rounded-lg px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-300">
                        <span className="text-xs sm:text-sm font-medium text-gray-600 flex items-center flex-shrink-0">
                          <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                          macOS:
                        </span>
                        <kbd className="px-2 sm:px-3 py-1 sm:py-2 bg-gray-100 group-hover:bg-gray-200 text-gray-700 rounded text-xs sm:text-sm font-mono border border-gray-200 group-hover:border-gray-300 transition-all duration-300 shadow-sm ml-2 flex-shrink-0">
                          {shortcut.mac}
                        </kbd>
                      </div>
                    </div>

                    {/* Hover effect indicator */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>

                    {/* Bottom accent line */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${shortcut.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl`}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Enhanced bottom section */}
        <div className="text-center mt-16 sm:mt-20">
          <div className="inline-flex items-center space-x-4 bg-white/90 backdrop-blur-sm rounded-2xl px-6 sm:px-8 py-4 sm:py-6 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 group">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">
                Pro tip: Memorize these shortcuts for ninja-level speed!
              </span>
            </div>
            <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300">
              🥷
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShortcutsSection;
