import { Sparkles } from "lucide-react";
import { TextRevealCard } from "./ui/text-reveal-card";

const TextRevealDemo = () => {
  return (
    <section className="px-4 sm:px-8 py-16 sm:py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="decorative-blob absolute top-20 left-20 w-64 h-64 opacity-10"></div>
        <div className="decorative-blob absolute bottom-20 right-20 w-80 h-80 opacity-15"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="mb-6 bounce-in">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-700 text-sm font-semibold border border-blue-200">
              <Sparkles className="w-4 h-4 mr-2 text-blue-900" />
              Interactive Experience
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight mb-6 scroll-watcher">
            <span className="gradient-text-primary">Hover to Reveal</span>
            <br />
            <span className="gradient-text-fun text-2xl sm:text-3xl md:text-5xl">
              The Secret!
            </span>
            <span className="text-2xl sm:text-3xl md:text-5xl text-gray-800">
              ✨
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8 sm:mb-12">
            Move your cursor across the card below to discover the hidden
            principle on which the platform is built!
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-4xl">
            <TextRevealCard
              text="Coding is tough, need to browser forever!"
              revealText="Use noBound and get all the help that you need"
              className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-2xl w-full max-w-none mx-4"
            ></TextRevealCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TextRevealDemo;
