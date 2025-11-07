"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/assets/img/logo.png"
            alt="IDS Helpdesk Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          <span className="text-xl font-semibold text-gray-900">
            IDS Helpdesk
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10">
          <Link
            href="/"
            className="text-gray-800 font-medium hover:text-[#00b5ad] transition"
          >
            Home
          </Link>
          <Link
            href="/features"
            className="text-gray-800 font-medium hover:text-[#00b5ad] transition"
          >
            Features
          </Link>
          <Link
            href="/pricing"
            className="text-gray-800 font-medium hover:text-[#00b5ad] transition"
          >
            Pricing
          </Link>
          <Link
            href="/demo"
            className="text-gray-800 font-medium hover:text-[#00b5ad] transition"
          >
            Demo
          </Link>
          <Link
            href="/contact"
            className="text-gray-800 font-medium hover:text-[#00b5ad] transition"
          >
            Contact
          </Link>
        </nav>

        {/* CTA + Mobile Button */}
        <div className="flex items-center gap-4">
          <Link
            href="/signup"
            className="hidden md:inline-block border border-[#00b5ad] text-[#00b5ad] px-6 py-2 rounded-md font-medium hover:bg-[#00b5ad] hover:text-white transition-all duration-300"
          >
            Try for Free
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-9 h-9 border border-gray-300 rounded-md"
          >
            <span
              className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
                menuOpen ? "opacity-0" : "my-1"
              }`}
            ></span>
            <span
              className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-md absolute w-full left-0 top-full"
          >
            <nav className="flex flex-col px-6 py-5 space-y-3">
              <Link
                href="/"
                className="text-gray-800 font-medium hover:text-[#00b5ad]"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/features"
                className="text-gray-800 font-medium hover:text-[#00b5ad]"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className="text-gray-800 font-medium hover:text-[#00b5ad]"
                onClick={() => setMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/demo"
                className="text-gray-800 font-medium hover:text-[#00b5ad]"
                onClick={() => setMenuOpen(false)}
              >
                Demo
              </Link>
              <Link
                href="/contact"
                className="text-gray-800 font-medium hover:text-[#00b5ad]"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/signup"
                className="border border-[#00b5ad] text-[#00b5ad] px-6 py-2 text-center rounded-md font-medium hover:bg-[#00b5ad] hover:text-white transition-all duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Try for Free
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
