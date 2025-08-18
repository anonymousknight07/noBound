import React from "react";
import { Sparkles } from "lucide-react";

const CheatSection = () => {
  return (
    <section className="px-8 min-h-[80vh] pt-10 md:py-20 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="decorative-blob absolute top-20 right-20 w-64 h-64 opacity-20"></div>
        <div className="decorative-blob absolute bottom-20 left-20 w-80 h-80 opacity-15"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-8 bounce-in">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-semibold border border-red-200">
            <Sparkles className="w-4 h-4 mr-2" />
            The Elephant in the Room
          </span>
        </div>

        <h2 className="text-6xl scroll-watcher md:text-8xl text-center font-black mb-12 leading-tight">
          <span className="text-gray-800">"But this feels like</span>
          <br />
          <span className="gradient-text-fun wiggle">CHEATING!</span>
          <span className="text-gray-800">" 😱</span>
        </h2>

        <div className="mb-12">
          <p className="text-xl md:text-2xl text-gray-600 mb-6 leading-relaxed">
            We get it. You're probably thinking this is too good to be true...
          </p>
          <p className="text-2xl md:text-3xl font-bold gradient-text-primary mb-8">
            And you're absolutely right! 😈
          </p>
        </div>

        <a
          href="https://github.com/anonymousknight07"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            type="button"
            className="fun-button text-xl md:text-2xl font-black px-12 py-6 rounded-2xl flex items-center space-x-4 active:scale-95 duration-300 transition-all glow mx-auto group shadow-2xl"
          >
            <span>We know... and we love it! 😏</span>
            <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </a>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
            <div className="text-3xl mb-2">🤫</div>
            <p className="text-gray-700 font-medium">
              Your secret is safe with us
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-green-100">
            <div className="text-3xl mb-2">⚡</div>
            <p className="text-gray-700 font-medium">
              10x faster than Stack Overflow
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-gray-700 font-medium">Works in any situation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheatSection;
