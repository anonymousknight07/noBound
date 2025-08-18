import { useState, useEffect } from "react";
import { Sparkles, Zap, Code, Eye, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  const [videoEnded, setVideoEnded] = useState(false);
  const [os, setOs] = useState<"Windows" | "Mac" | "Linux" | "Unknown">(
    "Unknown"
  );

  // Detect OS on client-side
  useEffect(() => {
    const userAgent = window.navigator.userAgent;

    if (userAgent.indexOf("Win") !== -1) setOs("Windows");
    else if (userAgent.indexOf("Mac") !== -1) setOs("Mac");
    else if (userAgent.indexOf("Linux") !== -1) setOs("Linux");
    else setOs("Unknown");
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  const handleSkip = () => {
    setVideoEnded(true);
  };

  // Define download links per OS
  const downloadLinks: Record<string, string> = {
    Windows: "/NoBound Setup 1.0.3.exe",
    Mac: "/NoBound Setup 1.0.3.exe",
    Linux: "/NoBound Setup 1.0.3.exe",
    Unknown: "/NoBound Setup 1.0.3.exe",
  };

  return (
    <>
      {/* Theatrical Intro Video */}
      {!videoEnded && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
          <video
            className="w-full h-auto sm:h-full object-contain sm:object-cover min-w-0"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
          >
            <source
              src="https://cdn.sanity.io/files/y2y9swqs/production/27a24199a4bbf63d20512712b948901c9779a4f8.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>

          {/* Controls Overlay */}
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 flex gap-2 sm:gap-4">
            <button
              onClick={handleSkip}
              className="px-2 py-1 sm:px-4 sm:py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 text-sm sm:text-base"
            >
              Skip
            </button>
          </div>

          {/* Optional Video Title Overlay */}
          <div className="absolute bottom-4 left-4 sm:bottom-10 sm:left-10 bg-black/50 backdrop-blur-sm p-2 sm:p-4 rounded-xl text-white max-w-[calc(100%-2rem)] sm:max-w-none">
            <h2 className="text-lg sm:text-2xl font-bold">
              Welcome to noBound
            </h2>
          </div>
        </div>
      )}

      {/* Cinematic Hero Fade-In */}
      <AnimatePresence>
        {videoEnded && (
          <motion.section
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden"
          >
            {/* Decorative Background */}
            <div className="absolute top-8 right-8 sm:top-16 sm:right-16 opacity-30">
              <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-cyan-400" />
            </div>
            <div className="absolute top-16 left-8 sm:top-32 sm:left-16 opacity-40">
              <Zap className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 text-cyan-500" />
            </div>
            <div className="absolute bottom-12 right-8 sm:bottom-20 sm:right-20 opacity-25">
              <Code className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-gray-600" />
            </div>
            <div className="absolute bottom-20 left-8 sm:bottom-32 sm:left-20 opacity-35">
              <Eye className="w-12 h-12 sm:w-16 sm:h-16 lg:w-18 lg:h-18 text-black" />
            </div>

            {/* Hero Content */}
            <div className="max-w-5xl mx-auto relative z-10 px-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-6 sm:mb-8">
                <span className="gradient-text-primary block">
                  Ace Your{" "}
                  <Typewriter
                    words={["Coding Rounds", "Interviews"]}
                    loop={false}
                    cursor
                    cursorStyle="|"
                    typeSpeed={80}
                    deleteSpeed={50}
                    delaySpeed={1000}
                  />
                </span>
                <span className="gradient-text-fun block">With noBound</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-medium px-4">
                Meet noBound – your intelligent coding companion that helps you
                practice, prepares you for interviews, and boosts your
                confidence.
              </p>

              {/* Download Button */}
              <div className="flex justify-center">
                <a
                  href={downloadLinks[os]}
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-semibold rounded-xl shadow-md transition-all duration-300"
                >
                  <Download className="w-5 h-5" />
                  Download noBound for {os !== "Unknown" ? os : "your system"}
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hero;
