import React, { useState } from "react";
import {
  Settings,
  Sparkles,
 
  Send,
  User,
  Download,
  ExternalLink,
  Minimize2,
  Maximize2,
  Volume2,
  VolumeX,
} from "lucide-react";

const DemoSection = () => {
  const [userMessage, setUserMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content:
        "I can see you're viewing the noBound homepage! 🎯 This AI assistant is designed to be your secret coding weapon - monitoring your screen and providing contextual help before you even ask for it.",
      features: [
        "Completely undetectable - No browser extensions or suspicious processes",
        "Real-time screen analysis - Understands what you're looking at instantly",
        "Multiple AI models - Gemini, GPT, Claude, and more at your fingertips",
      ],
      timestamp: "Just now",
      showDownload: true,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleSendMessage = () => {
    if (!userMessage.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      type: "user",
      content: userMessage,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsTyping(true);

    setTimeout(() => {
      let botResponse =
        "That's a great question! 🤔 I'm designed to help with all kinds of coding challenges. Whether you need help debugging, understanding code, or just want to chat about programming, I'm your secret weapon!";

      const newBotMessage = {
        id: messages.length + 2,
        type: "bot",
        content: botResponse,
        timestamp: "Just now",
        showDownload: true,
      };

      setMessages((prev) => [...prev, newBotMessage]);
      setIsTyping(false);
    }, 1500);

    setUserMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleDownload = () => {
    window.open("/NoBound Setup 1.0.3.exe", "_blank");
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#00e0fc]/10 text-[#00e0fc] text-xs sm:text-sm font-semibold border border-[#00e0fc]/30">
            <Sparkles className="w-4 h-4 mr-2 text-[#00e0fc]" />
            See It In Action
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4 sm:mt-6">
            <span className="text-[#00e0fc]">Watch the Magic</span>
            <br /> Happen! ✨
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mt-3 sm:mt-4 px-4">
            This is what it looks like when noBound saves your day (and your
            job! 😅)
          </p>
        </div>

        <div
          className={`bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#00e0fc]/30 transition-all duration-500 ${
            isMinimized ? "max-w-xs sm:max-w-sm mx-auto" : "w-full"
          }`}
        >
          {/* Window Header */}
          <div className="bg-gray-50 px-3 sm:px-6 py-2 sm:py-3 border-b border-[#00e0fc]/20 flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="flex space-x-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-xs sm:text-sm text-[#00e0fc] font-semibold bg-[#00e0fc]/10 px-2 sm:px-3 py-1 rounded-full">
                🚀 noBound Active
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 sm:p-2 hover:bg-[#00e0fc]/10 rounded-lg"
              >
                {isMuted ? (
                  <VolumeX className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                ) : (
                  <Volume2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#00e0fc]" />
                )}
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 sm:p-2 hover:bg-[#00e0fc]/10 rounded-lg"
              >
                {isMinimized ? (
                  <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#00e0fc]" />
                ) : (
                  <Minimize2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#00e0fc]" />
                )}
              </button>
              <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 hover:text-[#00e0fc] cursor-pointer" />
            </div>
          </div>

          {/* Chat Interface */}
          {!isMinimized && (
            <div className="h-64 sm:h-80 overflow-y-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className="flex items-start space-x-2 sm:space-x-4"
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0 ${
                      message.type === "bot"
                        ? "bg-[#00e0fc]"
                        : "bg-gradient-to-r from-[#00e0fc] to-cyan-400"
                    }`}
                  >
                    {message.type === "bot" ? (
                      <img
                        src="/noo.png"
                        alt="noBound AI"
                        className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-white"
                      />
                    ) : (
                      <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-1 sm:space-x-2 mb-1 sm:mb-2">
                      <span
                        className={`text-xs sm:text-sm font-semibold ${
                          message.type === "bot"
                            ? "text-[#00e0fc]"
                            : "text-cyan-600"
                        }`}
                      >
                        {message.type === "bot" ? "noBound AI" : "You"}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                        {message.timestamp}
                      </span>
                    </div>

                    <div
                      className={`rounded-xl p-4 border ${
                        message.type === "bot"
                          ? "bg-gradient-to-r from-white to-[#00e0fc]/5 border-[#00e0fc]/20"
                          : "bg-[#00e0fc]/10 border-[#00e0fc]/30"
                      }`}
                    >
                      <p className="text-gray-800 text-xs sm:text-sm mb-1 sm:mb-2">
                        {message.content}
                      </p>

                      {message.showDownload && (
                        <div className="bg-white rounded-lg p-2 sm:p-4 border border-[#00e0fc]/30">
                          <h4 className="font-bold text-gray-900 mb-1 sm:mb-2 flex items-center text-xs sm:text-sm">
                            <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-[#00e0fc]" />
                            Ready to become a coding ninja?
                          </h4>
                          <p className="text-xs text-gray-600 mb-2 sm:mb-3">
                            Download noBound now and unlock your programming
                            superpowers!
                          </p>
                          <button
                            onClick={handleDownload}
                            className="flex items-center justify-center space-x-1 sm:space-x-2 bg-[#00e0fc] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-cyan-400 transition-all text-xs sm:text-sm font-semibold w-full sm:w-auto"
                          >
                            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>Download Now</span>
                            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Input Area */}
          {!isMinimized && (
            <div className="border-t border-[#00e0fc]/20 p-3 sm:p-4 bg-gray-50">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <textarea
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about noBound..."
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-[#00e0fc]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00e0fc] resize-none text-xs sm:text-sm"
                  rows={1}
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userMessage.trim() || isTyping}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#00e0fc] text-white rounded-lg hover:bg-cyan-400 transition-all disabled:opacity-50 flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm font-semibold flex-shrink-0"
                >
                  <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
