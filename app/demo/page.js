"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DemoPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    country: "",
    organizationSize: "",
    phone: "",
    acceptTerms: false,
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
      alert("Please accept the Terms of Service and Privacy Notice.");
      return;
    }
    setStatus("loading");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          company: "",
          country: "",
          organizationSize: "",
          phone: "",
          acceptTerms: false,
        });
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/img/helpdesk-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-white/80"></div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 py-32 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Experience the{" "}
                <span className="text-[#00b5ad]">IDS Helpdesk</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg mx-auto lg:mx-0">
                Transform your customer support with a unified Helpdesk that
                connects WhatsApp, Email, and internal communication in one
                intelligent workspace.
              </p>

              <ul className="space-y-3 text-gray-700 font-medium">
                <li>✓ Unified WhatsApp, Email & Internal Support</li>
                <li>✓ AI-Driven Ticket Routing</li>
                <li>✓ Multi-tenant Workspace Setup</li>
                <li>✓ No credit card required</li>
              </ul>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 md:p-10"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                Start Your 14-Day Free Helpdesk Trial
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="Business Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                />

                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                />

                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                />

                <select
                  name="organizationSize"
                  value={formData.organizationSize}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                >
                  <option value="">Organization Size</option>
                  <option value="1-10 employees">1-10 employees</option>
                  <option value="10-50 employees">10-50 employees</option>
                  <option value="50-200 employees">50-200 employees</option>
                  <option value="200+ employees">200+ employees</option>
                </select>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#00b5ad] focus:outline-none"
                />

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                    className="mt-1 accent-[#00b5ad]"
                  />
                  <label className="text-sm text-gray-700 leading-snug">
                    By supplying my contact information, I accept the{" "}
                    <a href="/terms" className="text-[#00b5ad] hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      className="text-[#00b5ad] hover:underline"
                    >
                      Privacy Notice
                    </a>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#00b5ad] text-white font-semibold py-3 rounded-md hover:bg-[#009891] transition"
                >
                  {status === "loading"
                    ? "Submitting..."
                    : "TRY HELP DESK FREE FOR 14 DAYS"}
                </button>

                {status === "success" && (
                  <p className="text-green-600 text-sm text-center mt-2">
                    ✅ Trial request submitted successfully. We’ll contact you
                    soon!
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-600 text-sm text-center mt-2">
                    ❌ Something went wrong. Please try again later.
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
