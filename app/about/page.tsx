"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#F8FAFC] py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl font-semibold text-[#0B1F3A] leading-tight">
            Building Businesses with Clarity & Compliance
          </h1>

          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            Inside Law Service (ILS) is a modern compliance and business
            services platform helping entrepreneurs register, manage,
            and scale their businesses with confidence.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="mt-16 border-t border-gray-200"></div>

        {/* Two Column Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-16">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-semibold text-[#0B1F3A]">
              What We Do
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
              We specialize in company incorporation, GST compliance,
              annual filings, and financial outsourcing services including
              bookkeeping and payroll management.
            </p>

            <p className="mt-6 text-gray-700 leading-relaxed">
              Our systems are designed to eliminate compliance stress
              so founders can focus on growth, innovation, and scaling.
            </p>
          </div>

          {/* Right */}
          <div>
            <h2 className="text-2xl font-semibold text-[#0B1F3A]">
              Our Approach
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
              We combine legal expertise with modern technology to provide
              transparent pricing, structured workflows, and reliable
              turnaround times.
            </p>

            <p className="mt-6 text-gray-700 leading-relaxed">
              No hidden charges. No confusing paperwork. Just clarity,
              accuracy, and long-term partnership.
            </p>
          </div>

        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-4xl font-semibold text-[#0B1F3A]">500+</h3>
            <p className="mt-2 text-gray-600">Companies Incorporated</p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-[#0B1F3A]">5+</h3>
            <p className="mt-2 text-gray-600">Years Experience</p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-[#0B1F3A]">98%</h3>
            <p className="mt-2 text-gray-600">Client Satisfaction</p>
          </div>

          <div>
            <h3 className="text-4xl font-semibold text-[#0B1F3A]">24h</h3>
            <p className="mt-2 text-gray-600">Response Time</p>
          </div>

        </div>

      </div>
    </section>
  );
}