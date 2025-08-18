import React, { useState, useEffect } from "react";
import {
  Shield,
  Zap,
  Star,
  Users,
  Clock,
  TrendingUp,
  Award,
  CheckCircle,
} from "lucide-react";

const UseCases = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [animationStep, setAnimationStep] = useState(0);

  const platforms = [
    {
      name: "Slack",
      image: "slack.png",
      gradient: "from-gray-100 to-gray-200",
      description: "Practice communication skills",
      category: "Communication",
      users: "12M+",
      rating: 4.9,
      features: [
        "Practice professional communication",
        "Learn context-appropriate responses",
        "Improve team collaboration skills",
        "Build confidence in workplace chat",
      ],
      useCases: [
        "Interview communication prep",
        "Professional messaging practice",
        "Technical discussion training",
        "Workplace etiquette learning",
      ],
      stealthLevel: "🎯🎯🎯🎯🎯",
      detectionRisk: "Practice Mode",
    },
    {
      name: "Google Meet",
      image: "meet.png",
      gradient: "from-gray-100 to-gray-200",
      description: "Interview preparation assistant",
      category: "Video Conferencing",
      users: "300M+",
      rating: 4.8,
      features: [
        "Interview question preparation",
        "Real-time guidance during practice",
        "Technical presentation help",
        "Confidence building exercises",
      ],
      useCases: [
        "Mock interview practice",
        "Technical interview prep",
        "Presentation skill building",
        "Communication improvement",
      ],
      stealthLevel: "🎯🎯🎯🎯🎯",
      detectionRisk: "Learning Mode",
    },
    {
      name: "Zoom",
      image: "zoom.png",
      gradient: "from-gray-100 to-gray-200",
      description: "Virtual interview coach",
      category: "Video Conferencing",
      users: "500M+",
      rating: 4.7,
      features: [
        "Screen sharing practice",
        "Interview question coaching",
        "Session review and feedback",
        "Performance improvement tips",
      ],
      useCases: [
        "Remote interview preparation",
        "Coding assessment practice",
        "Technical demo rehearsal",
        "Presentation skill development",
      ],
      stealthLevel: "🎯🎯🎯🎯🎯",
      detectionRisk: "Training Mode",
    },
    {
      name: "Teams",
      image: "teams.png",
      gradient: "from-gray-100 to-gray-200",
      description: "Collaboration skills trainer",
      category: "Collaboration",
      users: "280M+",
      rating: 4.6,
      features: [
        "Team collaboration practice",
        "Professional communication training",
        "Meeting participation skills",
        "Project discussion preparation",
      ],
      useCases: [
        "Team interview scenarios",
        "Code review practice",
        "Documentation skills",
        "Collaborative problem solving",
      ],
      stealthLevel: "🎯🎯🎯🎯🎯",
      detectionRisk: "Study Mode",
    },
  ];

  const stealthFeatures = [
    {
      icon: Shield,
      title: "Safe Practice",
      description:
        "Practice in a safe, controlled environment. Build confidence without pressure!",
      color: "blue",
      stats: "100% Safe",
    },
    {
      icon: Zap,
      title: "Real-time Learning",
      description:
        "Get instant feedback and guidance as you practice coding problems!",
      color: "green",
      stats: "Instant Feedback",
    },
    {
      icon: TrendingUp,
      title: "Rapid Improvement",
      description:
        "See measurable improvement in your coding skills and interview performance!",
      color: "purple",
      stats: "Fast Progress",
    },
  ];

  // Auto-cycle through animation steps
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePlatformClick = (platformName: string) => {
    setSelectedPlatform(
      selectedPlatform === platformName ? null : platformName
    );
  };

  return (
    <section
      id="use-cases"
      className="px-8 min-h-screen py-20 flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden"
    >
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        <div className="decorative-blob absolute top-32 left-32 w-72 h-72 opacity-10"></div>
        <div className="decorative-blob absolute bottom-32 right-32 w-96 h-96 opacity-15"></div>
        <div className="absolute top-20 right-20 opacity-20 rotate">
          <Star className="w-24 h-24 text-yellow-400" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-15 float">
          <Users className="w-28 h-28 text-green-400" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-8 bounce-in">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 text-green-300 text-sm font-semibold border border-green-400/30 shadow-lg">
            <Shield className="w-4 h-4 mr-2 text-blue-900" />
            Stealth Mode Activated
          </span>
        </div>

        <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8 scroll-watcher">
          <span className="text-white">Practice Makes</span>
          <br />
          <span className="gradient-text-fun text-6xl md:text-8xl">
            Perfect!
          </span>
          <span className="text-6xl md:text-8xl text-gray-800">🎯</span>
        </h2>

        <p className="text-xl md:text-2xl text-gray-300 mb-16 max-w-4xl mx-auto leading-relaxed">
          <span className="text-green-400 font-semibold">
            Build your confidence.
          </span>{" "}
          Practice in a safe environment.
          <br />
          Prepare for real interview scenarios.
          <br />
          <span className="text-blue-300 font-semibold">
            Excel in your next opportunity! ✨
          </span>
        </p>

        {/* Interactive Platform Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 px-4">
          {platforms.map((platform, index) => {
            const isSelected = selectedPlatform === platform.name;

            return (
              <div
                key={platform.name}
                onClick={() => handlePlatformClick(platform.name)}
                className={`group relative p-4 sm:p-6 rounded-3xl cursor-pointer transform transition-all duration-700 hover:scale-105 sm:hover:scale-110 ${
                  isSelected
                    ? "bg-white/10 backdrop-blur-xl shadow-2xl scale-105 sm:scale-110 z-10 border border-blue-300/30"
                    : "bg-white/10 backdrop-blur-xl border border-white/10 hover:border-blue-200/30 shadow-md"
                } interactive-card`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Selection Indicator */}
                {isSelected && (
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                )}

                {/* Platform Stats */}
                <div className="font-bold text-white text-lg sm:text-xl mb-2">
                  {platform.name}
                </div>
                <div className="text-gray-200 text-xs sm:text-sm font-medium mb-2 sm:mb-3">
                  {platform.description}
                </div>
                <div className="inline-block px-2 sm:px-3 py-1 bg-blue-500/20 rounded-full text-xs font-semibold text-blue-300 mb-2 sm:mb-3">
                  {platform.category}
                </div>

                {/* Platform Image */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 rounded-xl overflow-hidden">
                  <img
                    src={platform.image}
                    alt={platform.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Platform Info */}
                <div className="font-bold text-white text-lg sm:text-xl mb-2">
                  {platform.name}
                </div>
                <div className="text-white text-xs sm:text-sm font-medium mb-2 sm:mb-3">
                  {platform.description}
                </div>

                {/* Category Badge */}
                <div className="inline-block px-2 sm:px-3 py-1 bg-blue-100 rounded-full text-xs font-semibold text-blue-700 mb-2 sm:mb-3">
                  {platform.category}
                </div>

                {/* Practice Level */}
                <div className="text-xs text-gray-300 mb-1 sm:mb-2">
                  Practice Level:
                </div>
                <div className="text-sm sm:text-lg mb-1 sm:mb-2">
                  {platform.stealthLevel}
                </div>

                {/* Mode */}
                <div className="text-xs font-bold text-blue-300">
                  Mode: {platform.detectionRisk}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Detailed Platform View */}
        {selectedPlatform && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-4 sm:p-6 lg:p-8 border border-gray-700 mb-12 sm:mb-16 animate-in slide-in-from-bottom duration-500 mx-4">
            {(() => {
              const platform = platforms.find(
                (p) => p.name === selectedPlatform
              )!;
              return (
                <div className="space-y-6 sm:space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                      {platform.name} Deep Dive
                    </h3>
                    <p className="text-gray-300 text-base sm:text-lg px-4">
                      How noBound transforms your {platform.name} experience
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {/* Features */}
                    <div className="space-y-3 sm:space-y-4">
                      <h4 className="text-lg sm:text-xl font-bold text-white flex items-center">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-yellow-400" />
                        Smart Features
                      </h4>
                      <div className="space-y-2 sm:space-y-3">
                        {platform.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-gray-700/50 rounded-xl hover:bg-gray-700/70 transition-colors duration-300"
                          >
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Use Cases */}
                    <div className="space-y-3 sm:space-y-4">
                      <h4 className="text-lg sm:text-xl font-bold text-white flex items-center">
                        <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-400" />
                        Perfect For
                      </h4>
                      <div className="space-y-2 sm:space-y-3">
                        {platform.useCases.map((useCase, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 bg-gray-700/50 rounded-xl hover:bg-gray-700/70 transition-colors duration-300"
                          >
                            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-base text-gray-300">
                              {useCase}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Close Button */}
                  <div className="text-center">
                    <button
                      onClick={() => setSelectedPlatform(null)}
                      className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-300 font-semibold text-sm sm:text-base"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Enhanced Stealth Features */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-700 max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mr-2 sm:mr-3" />
            <h3 className="text-2xl sm:text-3xl font-bold text-white text-center">
              How Effective Is Our Training?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
            {stealthFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              const isHovered = hoveredFeature === index;
              const isAnimated = animationStep === index;

              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredFeature(index)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className={`group relative p-4 sm:p-6 rounded-2xl transition-all duration-500 cursor-pointer transform hover:scale-105 ${
                    isHovered || isAnimated
                      ? `bg-${feature.color}-500/20 border-2 border-${feature.color}-400/50 shadow-xl scale-105`
                      : "bg-gray-700/50 border-2 border-transparent hover:bg-gray-700/70"
                  }`}
                >
                  {/* Animated Background */}
                  {(isHovered || isAnimated) && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-r from-${feature.color}-500/10 to-transparent rounded-2xl animate-pulse`}
                    ></div>
                  )}

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300 ${
                        isHovered || isAnimated
                          ? `bg-gradient-to-r from-${feature.color}-500 to-${feature.color}-600 text-white shadow-lg scale-110`
                          : "bg-gray-600 text-gray-300 group-hover:bg-gray-500"
                      }`}
                    >
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                    </div>

                    {/* Content */}
                    <h4 className="font-bold text-white mb-2 sm:mb-3 text-lg sm:text-xl">
                      {feature.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-3 sm:mb-4">
                      {feature.description}
                    </p>

                    {/* Stats */}
                    <div
                      className={`inline-flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1 rounded-full text-xs font-bold ${
                        isHovered || isAnimated
                          ? `bg-${feature.color}-500/20 text-${feature.color}-300 border border-${feature.color}-400/30`
                          : "bg-gray-600/50 text-gray-400"
                      }`}
                    >
                      <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span>{feature.stats}</span>
                    </div>
                  </div>

                  {/* Hover Indicator */}
                  {(isHovered || isAnimated) && (
                    <div className="absolute top-4 right-4">
                      <div
                        className={`w-3 h-3 bg-${feature.color}-400 rounded-full animate-pulse`}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Stats */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="p-3 sm:p-4 bg-gray-700/30 rounded-xl">
              <div className="text-2xl sm:text-3xl font-black text-green-400 mb-1 sm:mb-2">
                95%
              </div>
              <div className="text-gray-300 text-xs sm:text-sm">
                Success Rate
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-gray-700/30 rounded-xl">
              <div className="text-2xl sm:text-3xl font-black text-blue-400 mb-1 sm:mb-2">
                24/7
              </div>
              <div className="text-gray-300 text-xs sm:text-sm">
                Practice Available
              </div>
            </div>
            <div className="p-3 sm:p-4 bg-gray-700/30 rounded-xl">
              <div className="text-2xl sm:text-3xl font-black text-purple-400 mb-1 sm:mb-2">
                1000+
              </div>
              <div className="text-gray-300 text-xs sm:text-sm">
                Practice Problems
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
