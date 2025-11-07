"use client";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Top Navigation */}
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1">
        <HeroSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
