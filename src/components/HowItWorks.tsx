import React, { useState, useEffect } from "react";
import {
  Camera,
  MessageSquare,
  Zap,
  Eye,
  ArrowRight,
  Sparkles,
  Code,
  Brain,
  Shield,
  Play,
  CheckCircle,
  Clock,
  Target,
} from "lucide-react";

const HowItWorks = () => {
  const [activeMode, setActiveMode] = useState<"spy" | "chat" | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const modes = [
    {
      id: "spy",
      title: "Analysis Mode",
      subtitle: "Smart Practice Assistant",
      icon: Camera,
      emoji: "🔍",
      gradient: "from-cyan-500 to-cyan-600",
      bgGradient: "from-cyan-50 to-cyan-100",
      accentColor: "cyan",
      description:
        "Capture your coding practice and get intelligent feedback! Perfect for analyzing your approach to coding problems and identifying areas for improvement.",
      features: [
        {
          icon: Zap,
          text: "Lightning-fast screen analysis for immediate feedback ⚡",
          color: "text-cyan-600",
        },
        {
          icon: Brain,
          text: "AI analyzes your code and suggests improvements 🔍",
          color: "text-cyan-600",
        },
        {
          icon: Code,
          text: "Perfect for coding interview preparation & practice 🧩",
          color: "text-cyan-600",
        },
      ],
      proTip: "Works with any coding environment - practice anywhere! 🎯",
      demoSteps: [
        {
          title: "Capture practice",
          subtitle: "Ctrl+H",
          description: "Capture your coding practice session",
          icon: Camera,
          duration: "0.1s",
        },
        {
          title: "Get analysis",
          subtitle: "Processing...",
          description: "AI examines your code and approach",
          icon: Brain,
          duration: "0.8s",
        },
        {
          title: "Receive feedback",
          subtitle: "Insights ready!",
          description: "Get personalized improvement suggestions",
          icon: CheckCircle,
          duration: "Instant",
        },
        {
          title: "Improve skills",
          subtitle: "🎯 Growth!",
          description: "Apply feedback and level up",
          icon: Sparkles,
          duration: "Forever",
        },
      ],
    },
    {
      id: "chat",
      title: "Coaching Mode",
      subtitle: "Your Personal Interview Coach",
      icon: MessageSquare,
      emoji: "💬",
      gradient: "from-black to-gray-800",
      bgGradient: "from-gray-50 to-gray-100",
      accentColor: "gray",
      description:
        "Interactive coaching sessions! Perfect for interview preparation, getting explanations, and building confidence through practice conversations.",
      features: [
        {
          icon: MessageSquare,
          text: "Direct coaching conversations focused on your growth 💪",
          color: "text-gray-800",
        },
        {
          icon: Brain,
          text: 'Perfect for interview prep & "how should I approach this?" moments 🤔',
          color: "text-gray-800",
        },
        {
          icon: Shield,
          text: "Practice conversations without pressure (add screenshots if helpful!) 📸",
          color: "text-gray-800",
        },
      ],
      proTip:
        "It remembers your progress and adapts to your learning style! 🤝",
      demoSteps: [
        {
          title: "Start coaching",
          subtitle: "Let's practice!",
          description: "Begin your interview preparation session",
          icon: MessageSquare,
          duration: "0.1s",
        },
        {
          title: "Get guidance",
          subtitle: "Coaching...",
          description: "Receive personalized coaching and tips",
          icon: Brain,
          duration: "1.2s",
        },
        {
          title: "Practice more",
          subtitle: "Keep improving!",
          description: "Continue building your skills",
          icon: ArrowRight,
          duration: "Ongoing",
        },
        {
          title: "Ace interviews",
          subtitle: "🎯 Success!",
          description: "Confidently tackle real interviews",
          icon: Target,
          duration: "Always",
        },
      ],
    },
  ];

  // Auto-play demo steps
  useEffect(() => {
    if (!isAutoPlaying || !activeMode) return;

    const currentMode = modes.find((m) => m.id === activeMode);
    if (!currentMode) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % currentMode.demoSteps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [activeMode, isAutoPlaying, modes]);

  const handleModeSelect = (modeId: "spy" | "chat") => {
    setActiveMode(modeId);
    setActiveStep(0);
    setIsAutoPlaying(true);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section
      id="how-it-works"
      className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32 min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Enhanced Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 opacity-20 float">
          <Zap className="w-24 sm:w-32 h-24 sm:h-32 text-cyan-400" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-15 wiggle">
          <Eye className="w-20 sm:w-28 h-20 sm:h-28 text-black" />
        </div>
        <div className="absolute top-1/2 left-10 opacity-10 rotate">
          <Code className="w-16 h-16 text-gray-600" />
        </div>
        <div className="absolute top-1/3 right-10 opacity-10 bounce-in">
          <Brain className="w-18 h-18 text-cyan-500" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-4 sm:mb-6 bounce-in">
            <span className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-cyan-100 to-gray-100 text-cyan-700 text-xs sm:text-sm font-semibold border border-cyan-200 shadow-lg">
              <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-black" />
              Choose Your Superpower
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 sm:mb-8 scroll-watcher">
            <span className="gradient-text-primary block mb-2">
              Two Powerful Modes
            </span>
            <span className="gradient-text-fun text-3xl sm:text-4xl md:text-5xl lg:text-6xl block">
              for Interview Success!
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800">
              🎯
            </span>
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Choose your training method:{" "}
            <span className="text-cyan-600 font-semibold">
              analyze your practice
            </span>{" "}
            or
            <span className="text-black font-semibold">
              interactive coaching
            </span>
          </p>

          {/* Mode Selection Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {modes.map((mode) => {
              const IconComponent = mode.icon;
              const isSelected = activeMode === mode.id;

              return (
                <button
                  key={mode.id}
                  onClick={() => handleModeSelect(mode.id as "spy" | "chat")}
                  className={`group relative px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl transition-all duration-500 transform hover:scale-105 shadow-xl ${
                    isSelected
                      ? `bg-gradient-to-r ${mode.gradient} text-white shadow-2xl scale-105`
                      : "bg-white/90 backdrop-blur-sm text-gray-700 hover:shadow-2xl border border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent
                      className={`w-6 h-6 transition-transform duration-300 ${
                        isSelected ? "scale-110" : "group-hover:scale-110"
                      }`}
                    />
                    <span>{mode.title}</span>
                    <span className="text-2xl">{mode.emoji}</span>
                  </div>

                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Demo Area */}
        {activeMode && (
          <div className="bg-white/95 backdrop-blur-lg rounded-4xl p-8 sm:p-12 shadow-2xl border border-gray-200 mb-12">
            {(() => {
              const currentMode = modes.find((m) => m.id === activeMode)!;
              const IconComponent = currentMode.icon;

              return (
                <div className="space-y-8">
                  {/* Mode Header */}
                  <div className="text-center">
                    <div
                      className={`w-20 h-20 bg-gradient-to-r ${currentMode.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse`}
                    >
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black text-gray-800 mb-2">
                      {currentMode.title} Demo
                    </h3>
                    <p className="text-lg text-gray-600 mb-6">
                      {currentMode.description}
                    </p>

                    {/* Auto-play Control */}
                    <button
                      onClick={toggleAutoPlay}
                      className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                        isAutoPlaying
                          ? `bg-gradient-to-r ${currentMode.gradient} text-white shadow-lg`
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <Play
                        className={`w-4 h-4 ${
                          isAutoPlaying ? "animate-pulse" : ""
                        }`}
                      />
                      <span>
                        {isAutoPlaying ? "Auto-playing" : "Play Demo"}
                      </span>
                    </button>
                  </div>

                  {/* Interactive Steps */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {currentMode.demoSteps.map((step, index) => {
                      const StepIcon = step.icon;
                      const isActive = index === activeStep;
                      const isCompleted = index < activeStep;

                      return (
                        <div
                          key={index}
                          onClick={() => setActiveStep(index)}
                          className={`group relative p-4 sm:p-6 rounded-2xl border-2 cursor-pointer transition-all duration-500 transform hover:scale-105 ${
                            isActive
                              ? `border-cyan-400 bg-gradient-to-br ${currentMode.bgGradient} shadow-xl scale-105`
                              : isCompleted
                              ? `border-cyan-200 bg-cyan-50/50`
                              : "border-gray-200 bg-white/50 hover:border-gray-300"
                          }`}
                        >
                          {/* Step Number */}
                          <div
                            className={`absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              isActive || isCompleted
                                ? `bg-gradient-to-r ${currentMode.gradient} text-white shadow-lg`
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                            ) : (
                              index + 1
                            )}
                          </div>

                          {/* Step Icon */}
                          <div
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300 ${
                              isActive
                                ? `bg-gradient-to-r ${currentMode.gradient} text-white shadow-lg scale-110`
                                : isCompleted
                                ? `bg-${currentMode.accentColor}-100 text-${currentMode.accentColor}-600`
                                : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                            }`}
                          >
                            <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>

                          {/* Step Content */}
                          <div className="space-y-1 sm:space-y-2">
                            <h4
                              className={`font-bold text-base sm:text-lg ${
                                isActive ? `text-cyan-800` : "text-gray-800"
                              }`}
                            >
                              {step.title}
                            </h4>
                            <p
                              className={`text-xs sm:text-sm font-semibold ${
                                isActive ? `text-cyan-600` : "text-gray-600"
                              }`}
                            >
                              {step.subtitle}
                            </p>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {step.description}
                            </p>

                            {/* Duration Badge */}
                            <div
                              className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium mt-2 ${
                                isActive
                                  ? `bg-cyan-100 text-cyan-700`
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              <span>{step.duration}</span>
                            </div>
                          </div>

                          {/* Active Indicator */}
                          {isActive && (
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl animate-pulse pointer-events-none"></div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Features List */}
                  <div
                    className={`bg-gradient-to-r ${currentMode.bgGradient} rounded-2xl p-4 sm:p-6 border border-cyan-200`}
                  >
                    <h4
                      className={`font-bold text-cyan-800 mb-3 sm:mb-4 flex items-center text-base sm:text-lg`}
                    >
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      Why {currentMode.title} rocks:
                    </h4>
                    <div className="space-y-2 sm:space-y-3">
                      {currentMode.features.map((feature, index) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <div
                            key={index}
                            className="flex items-start group hover:translate-x-1 sm:hover:translate-x-2 transition-transform duration-300"
                          >
                            <div
                              className={`w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r ${currentMode.gradient} rounded-lg flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 group-hover:scale-110 transition-transform`}
                            >
                              <FeatureIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                            </div>
                            <span className="text-sm sm:text-base text-gray-700 font-medium group-hover:text-gray-800 transition-colors">
                              {feature.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pro Tip */}
                    <div
                      className={`mt-4 sm:mt-6 p-3 sm:p-4 bg-white/80 rounded-xl border border-cyan-200`}
                    >
                      <p
                        className={`text-sm sm:text-base text-cyan-700 font-medium`}
                      >
                        <span className="font-bold">Pro Tip:</span> Why{" "}
                        {currentMode.title} works:
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Enhanced bottom section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-6 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 group max-w-full mx-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base lg:text-lg font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">
                Switch between practice modes instantly!
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <kbd className="px-2 sm:px-3 lg:px-4 py-1 sm:py-2 lg:py-3 bg-gradient-to-r from-cyan-100 to-gray-100 text-cyan-700 rounded-lg text-xs sm:text-sm font-mono border border-cyan-200 font-bold group-hover:scale-105 transition-transform">
                Ctrl+M
              </kbd>
              <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300">
                🎯
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
