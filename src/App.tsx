import React from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import AIModels from "./components/AIModels";
import HowItWorks from "./components/HowItWorks";
import ShortcutsSection from "./components/ShortcutsSection";
import UseCases from "./components/UseCases";
import DemoSection from "./components/DemoSection";
import TextRevealDemo from "./components/TextRevealDemo";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <AIModels />
      <HowItWorks />
      <ShortcutsSection />
      <UseCases />
      <DemoSection />
      <TextRevealDemo />
      <Footer />
    </div>
  );
}

export default App;
