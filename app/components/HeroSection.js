"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-white"
      style={{
        backgroundImage: "url('/assets/img/helpdesk-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-white/70"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 py-36 md:py-44 flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center lg:text-left"
        >
          <h2 className="text-5xl md:text-6xl font-semibold leading-tight mb-6 text-gray-900">
            Customer Support Made{" "}
            <span className="text-[#00b5ad] relative">
              Effortless
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#00b5ad] rounded-full"></span>
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            IDS Helpdesk unifies WhatsApp, Email, and internal support into one
            intelligent workspace — empowering your business with automation,
            collaboration, and faster resolution times.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <a
              href="/demo"
              className="inline-block bg-[#00b5ad] text-white px-10 py-3 rounded-md font-medium text-lg transition-all duration-300 hover:bg-[#009891]"
            >
              View Demo
            </a>
            <a
              href="/signup"
              className="inline-block border border-[#00b5ad] text-[#00b5ad] px-10 py-3 rounded-md font-medium text-lg transition-all duration-300 hover:bg-[#00b5ad] hover:text-white"
            >
              Start Free Trial
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/2 flex justify-center relative"
        >
          <div className="relative w-[360px] md:w-[420px] lg:w-[480px]">
            <Image
              src="/assets/img/helpdesk-agent2.png"
              alt="IDS Helpdesk Representative"
              width={480}
              height={480}
              className="w-full h-auto object-contain drop-shadow-lg"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
