import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Star,
  Zap,
  Brain,
  Crown,
  Rocket,
  Heart,
  TrendingUp,
} from "lucide-react";

const AIModels = () => {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);
  const [animationStep, setAnimationStep] = useState(0);
  const [showComparison, setShowComparison] = useState(false);

  const models = [
    {
      name: "OpenAI",
      image: "./chatgpt.png",
      gradient: "from-gray-400 to-gray-600",
      overlayClass: "glow-overlay3",
      glowColor: "gray",
      tagline: "The Classic Pioneer",
      description:
        "The OG of AI models. Reliable, smart, and always ready to help with your coding adventures!",
      features: [
        "GPT-4 Turbo",
        "Code Generation",
        "Natural Language",
        "Problem Solving",
      ],
      stats: { speed: 85, accuracy: 92, creativity: 88 },
      specialty: "General Purpose",
      icon: Brain,
      color: "gray",
      popularity: 95,
      userCount: "100M+",
    },
    {
      name: "Gemini",
      image: "./google.png",
      gradient: "from-blue-400 to-blue-600",
      overlayClass: "glow-overlay1",
      glowColor: "blue",
      tagline: "The Smart Innovator",
      description:
        "Google's brilliant creation! Lightning-fast reasoning and incredible multimodal capabilities.",
      features: [
        "Multimodal AI",
        "Fast Reasoning",
        "Code Analysis",
        "Visual Understanding",
      ],
      stats: { speed: 95, accuracy: 90, creativity: 85 },
      specialty: "Multimodal",
      icon: Zap,
      color: "blue",
      popularity: 88,
      userCount: "50M+",
    },
    {
      name: "Groq",
      image: "./groq.png",
      gradient: "from-orange-400 to-red-500",
      overlayClass: "glow-overlay7",
      glowColor: "orange",
      tagline: "Lightning Speed Demon",
      description:
        "Blazingly fast! When you need answers at the speed of light, Groq is your best friend.",
      features: ["Ultra Fast", "Low Latency", "Real-time", "High Throughput"],
      stats: { speed: 100, accuracy: 85, creativity: 80 },
      specialty: "Speed",
      icon: Rocket,
      color: "orange",
      popularity: 75,
      userCount: "10M+",
    },
    {
      name: "Deepseek",
      image: "./deepseek.png",
      gradient: "from-blue-500 to-indigo-600",
      overlayClass: "glow-overlay4",
      glowColor: "blue",
      tagline: "The Deep Thinker",
      description:
        "Dives deep into complex problems. Perfect for those challenging coding puzzles that make you scratch your head!",
      features: [
        "Deep Analysis",
        "Complex Reasoning",
        "Code Optimization",
        "Mathematical",
      ],
      stats: { speed: 80, accuracy: 95, creativity: 90 },
      specialty: "Complex Problems",
      icon: Brain,
      color: "indigo",
      popularity: 70,
      userCount: "5M+",
    },
    {
      name: "Perplexity",
      image: "./perplexity.png",
      gradient: "from-purple-400 to-blue-500",
      overlayClass: "glow-overlay6",
      glowColor: "purple",
      tagline: "The Rising Star",
      description:
        "The new kid on the block with incredible potential! Fresh perspectives and innovative solutions.",
      features: [
        "Real-time Search",
        "Fact Checking",
        "Source Citations",
        "Research",
      ],
      stats: { speed: 88, accuracy: 87, creativity: 92 },
      specialty: "Research",
      icon: TrendingUp,
      color: "purple",
      popularity: 82,
      userCount: "15M+",
    },
    {
      name: "Claude",
      image: "claude.png",
      gradient: "from-amber-400 to-orange-500",
      overlayClass: "glow-overlay5",
      glowColor: "amber",
      tagline: "The Thoughtful Assistant",
      description:
        "Anthropic's masterpiece! Thoughtful, ethical, and incredibly helpful for complex reasoning tasks.",
      features: [
        "Ethical AI",
        "Long Context",
        "Thoughtful Responses",
        "Safety First",
      ],
      stats: { speed: 82, accuracy: 94, creativity: 89 },
      specialty: "Ethics & Safety",
      icon: Heart,
      color: "amber",
      popularity: 85,
      userCount: "25M+",
    },
  ];

  // Auto-cycle through models for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % models.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [models.length]);

  const handleModelClick = (modelName: string) => {
    setSelectedModel(selectedModel === modelName ? null : modelName);
  };

  const getStatColor = (value: number) => {
    if (value >= 90) return "text-green-600 bg-green-100";
    if (value >= 80) return "text-blue-600 bg-blue-100";
    if (value >= 70) return "text-yellow-600 bg-yellow-100";
    return "text-gray-600 bg-gray-100";
  };

  const StatBar = ({
    label,
    value,
    color,
  }: {
    label: string;
    value: number;
    color: string;
  }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span
          className={`text-xs font-bold px-2 py-1 rounded-full ${getStatColor(
            value
          )}`}
        >
          {value}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section className="px-4 sm:px-6 lg:px-8 min-h-screen py-12 sm:py-16 lg:py-20 flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        <div className="decorative-blob absolute top-20 left-20 w-64 h-64 opacity-20"></div>
        <div className="decorative-blob absolute bottom-20 right-20 w-80 h-80 opacity-15"></div>
        <div className="absolute top-32 right-32 opacity-25 rotate">
          <Star className="w-20 h-20 text-yellow-400" />
        </div>
        <div className="absolute bottom-32 left-32 opacity-20 float">
          <Crown className="w-24 h-24 text-purple-400" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-8 sm:mb-12 bounce-in">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-green-500/20 text-green-300 text-sm font-semibold border border-green-400/30 shadow-lg">
            <Sparkles className="w-4 h-4 mr-2 text-blue-900" />
            Premium AI Arsenal
          </span>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 sm:mb-8 scroll-watcher">
          <span className="text-white">The Best AI Brains for </span>
          <span className="gradient-text-fun text-5xl sm:text-6xl md:text-7xl lg:text-8xl block mt-2">
            FREE!
          </span>
          <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gray-800">
            🎉
          </span>
        </h2>

        <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 lg:mb-16 max-w-4xl mx-auto leading-relaxed">
          We've gathered the{" "}
          <span className="text-green-400 font-semibold">
            smartest AI models
          </span>{" "}
          on the planet.
          <br />
          <span className="text-blue-300">
            No credit card, no limits, just pure coding magic! ✨
          </span>
        </p>

        {/* Interactive Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              showComparison
                ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {showComparison ? "Hide Comparison" : "Compare Models"}
          </button>
          <div className="text-sm text-gray-400">
            Click any model to see detailed info!
          </div>
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 xl:gap-12 mb-8 sm:mb-12 px-4">
          {models.map((model, index) => {
            const IconComponent = model.icon;
            const isSelected = selectedModel === model.name;
            const isHovered = hoveredModel === model.name;
            const isAnimated = animationStep === index;

            return (
              <div
                key={model.name}
                onClick={() => handleModelClick(model.name)}
                onMouseEnter={() => setHoveredModel(model.name)}
                onMouseLeave={() => setHoveredModel(null)}
                className={`relative cursor-pointer mx-auto transition-all duration-700 flex flex-col items-center justify-center w-full max-w-sm h-80 sm:h-96 rounded-3xl bg-gradient-to-b from-gray-800 to-gray-900 overflow-hidden group ${
                  isSelected || isHovered || isAnimated
                    ? "scale-105 sm:scale-110 shadow-2xl z-10"
                    : "hover:scale-102 sm:hover:scale-105 shadow-xl"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Selection/Animation Indicator */}
                {(isSelected || isAnimated) && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center animate-pulse z-20">
                    <Star className="w-4 h-4 text-white fill-current" />
                  </div>
                )}

                {/* Popularity Badge */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex flex-col space-y-1 sm:space-y-2 z-20">
                  <div className="flex items-center space-x-1 text-xs font-bold text-white/90 bg-black/30 backdrop-blur-sm rounded-full px-1.5 py-0.5 sm:px-2 sm:py-1">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current text-yellow-400" />
                    <span>{model.popularity}%</span>
                  </div>
                  <div className="text-xs font-bold text-white/90 bg-black/30 backdrop-blur-sm rounded-full px-1.5 py-0.5 sm:px-2 sm:py-1">
                    {model.userCount}
                  </div>
                </div>

                {/* Specialty Badge */}
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20">
                  <div
                    className={`flex items-center space-x-1 text-xs font-bold text-white bg-gradient-to-r ${model.gradient} rounded-full px-2 py-0.5 sm:px-3 sm:py-1 shadow-lg`}
                  >
                    <IconComponent className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    <span className="hidden sm:inline">{model.specialty}</span>
                  </div>
                </div>

                {/* Enhanced Glow Effect */}
                <div className="absolute bottom-0 left-0 w-full h-full flex flex-col items-center justify-end pointer-events-none z-0">
                  <div
                    className={`glow-layer w-11/12 h-6 rounded-full bg-${
                      model.color
                    }-900 opacity-60 blur-lg mb-2 ${
                      isHovered || isSelected || isAnimated ? "opacity-80" : ""
                    } transition-opacity`}
                  ></div>
                  <div
                    className={`glow-layer w-10/12 h-4 rounded-full bg-${
                      model.color
                    }-700 opacity-50 blur-md mb-2 ${
                      isHovered || isSelected || isAnimated ? "opacity-70" : ""
                    } transition-opacity`}
                  ></div>
                  <div
                    className={`glow-layer w-9/12 h-4 rounded-full bg-${
                      model.color
                    }-100 opacity-70 blur-md ${
                      isHovered || isSelected || isAnimated ? "opacity-90" : ""
                    } transition-opacity`}
                  ></div>
                </div>

                {/* Content */}
                <div className="relative z-20 text-center m-auto group-hover:scale-105 transition-transform duration-300 px-4 sm:px-6">
                  {/* Model Image */}
                  <div className="mb-4 sm:mb-6 flex justify-center bounce-in w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Model Name */}
                  <div className="mb-2 sm:mb-3">
                    <span
                      className={`text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-b ${model.gradient} bg-clip-text text-transparent`}
                    >
                      {model.name}
                    </span>
                  </div>

                  {/* Tagline */}
                  <div className="text-xs sm:text-sm text-gray-300 font-medium mb-3 sm:mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {model.tagline}
                  </div>

                  {/* Quick Stats */}
                  {(isHovered || isSelected) && (
                    <div className="space-y-1 sm:space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Speed:</span>
                        <span
                          className={`font-bold ${
                            getStatColor(model.stats.speed).split(" ")[0]
                          }`}
                        >
                          {model.stats.speed}%
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Accuracy:</span>
                        <span
                          className={`font-bold ${
                            getStatColor(model.stats.accuracy).split(" ")[0]
                          }`}
                        >
                          {model.stats.accuracy}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Overlay */}
                <div
                  className={`absolute inset-0 rounded-3xl pointer-events-none z-10 ${
                    model.overlayClass
                  } ${
                    isHovered || isSelected || isAnimated
                      ? "opacity-80"
                      : "opacity-0"
                  } transition-opacity duration-500`}
                ></div>

                {/* Interactive Pulse Effect */}
                {(isHovered || isAnimated) && (
                  <div className="absolute inset-0 rounded-3xl border-2 border-white/30 animate-pulse pointer-events-none z-15"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Detailed Model View */}
        {selectedModel && (
          <div className="bg-gray-800/90 backdrop-blur-lg rounded-3xl p-4 sm:p-6 lg:p-8 border border-gray-700 mb-8 sm:mb-12 animate-in slide-in-from-bottom duration-500 max-w-4xl mx-auto">
            {(() => {
              const model = models.find((m) => m.name === selectedModel)!;
              const IconComponent = model.icon;

              return (
                <div className="space-y-6 sm:space-y-8">
                  {/* Header */}
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-3 sm:space-x-4 mb-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-xl">
                        <img
                          src={model.image}
                          alt={model.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3
                          className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${model.gradient} bg-clip-text text-transparent`}
                        >
                          {model.name}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-300">
                          {model.tagline}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
                      {model.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {/* Features */}
                    <div className="space-y-3 sm:space-y-4">
                      <h4 className="text-lg sm:text-xl font-bold text-white flex items-center">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-400" />
                        Key Features
                      </h4>
                      <div className="space-y-2 sm:space-y-3">
                        {model.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-gray-700/50 rounded-xl hover:bg-gray-700/70 transition-colors duration-300"
                          >
                            <div
                              className={`w-2 h-2 bg-gradient-to-r ${model.gradient} rounded-full`}
                            ></div>
                            <span className="text-sm sm:text-base text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Performance Stats */}
                    <div className="space-y-3 sm:space-y-4">
                      <h4 className="text-lg sm:text-xl font-bold text-white flex items-center">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-400" />
                        Performance
                      </h4>
                      <div className="space-y-3 sm:space-y-4">
                        <StatBar
                          label="Speed"
                          value={model.stats.speed}
                          color={model.gradient}
                        />
                        <StatBar
                          label="Accuracy"
                          value={model.stats.accuracy}
                          color={model.gradient}
                        />
                        <StatBar
                          label="Creativity"
                          value={model.stats.creativity}
                          color={model.gradient}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Close Button */}
                  <div className="text-center">
                    <button
                      onClick={() => setSelectedModel(null)}
                      className="px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-300 font-semibold shadow-lg text-sm sm:text-base"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Comparison Table */}
        {showComparison && (
          <div className="bg-gray-800/90 backdrop-blur-lg rounded-3xl p-4 sm:p-6 lg:p-8 border border-gray-700 mb-8 sm:mb-12 overflow-x-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center">
              Model Comparison
            </h3>
            <div className="min-w-full">
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="pb-3 sm:pb-4 text-gray-300 font-semibold text-sm sm:text-base">
                      Model
                    </th>
                    <th className="pb-3 sm:pb-4 text-gray-300 font-semibold text-sm sm:text-base">
                      Specialty
                    </th>
                    <th className="pb-3 sm:pb-4 text-gray-300 font-semibold text-sm sm:text-base">
                      Speed
                    </th>
                    <th className="pb-3 sm:pb-4 text-gray-300 font-semibold text-sm sm:text-base">
                      Accuracy
                    </th>
                    <th className="pb-3 sm:pb-4 text-gray-300 font-semibold text-sm sm:text-base">
                      Users
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((model, index) => (
                    <tr
                      key={model.name}
                      className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="py-3 sm:py-4">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg overflow-hidden">
                            <img
                              src={model.image}
                              alt={model.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-white font-semibold text-sm sm:text-base">
                            {model.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 sm:py-4 text-gray-300 text-sm sm:text-base">
                        {model.specialty}
                      </td>
                      <td className="py-3 sm:py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-bold ${getStatColor(
                            model.stats.speed
                          )}`}
                        >
                          {model.stats.speed}%
                        </span>
                      </td>
                      <td className="py-3 sm:py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-bold ${getStatColor(
                            model.stats.accuracy
                          )}`}
                        >
                          {model.stats.accuracy}%
                        </span>
                      </td>
                      <td className="py-3 sm:py-4 text-gray-300 text-sm sm:text-base">
                        {model.userCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Enhanced Bottom Section */}
        <div className="text-center">
          <p className="text-gray-400 text-base sm:text-lg mb-4 sm:mb-6 px-4">
            <span className="text-green-400 font-semibold">Pro tip:</span>{" "}
            Switch between models instantly!
          </p>
          {/* <div className="inline-flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 bg-gray-800/50 rounded-2xl px-6 py-4 border border-gray-700">
            <span className="text-gray-300 font-medium">Hot-swap with</span>
            <kbd className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-mono border border-gray-600 shadow-lg">
              Ctrl+Shift+M
            </kbd>
            <span className="text-2xl">🚀</span>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default AIModels;
