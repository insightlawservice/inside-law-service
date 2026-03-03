"use client";

import { useState, useEffect } from "react";
import { PopupModal } from "react-calendly";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  const [openCalendly, setOpenCalendly] = useState(false);
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootElement(document.body);
  }, []);
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen overflow-hidden pt-24">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/skyscraper.jpg')" }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0A2540]/85" />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-semibold text-white leading-tight">
                Start Your Company in India — Without the Legal Headache
              </h1>

              <p className="mt-6 text-lg text-gray-300">
                Incorporation, GST, Accounting & Compliance — All Managed in One Place.
                Built for Founders. Designed for Growth.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#pricing">
                  <button className="bg-[#635BFF] hover:bg-[#564FD8] text-white px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                    🚀 Start My Company
                  </button>
                </Link>

                <Link href="/contact">
                  <button className="border border-white text-white px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 active:translate-y-0">
                    📞 Book Free Consultation
                  </button>
                </Link>



              </div>

              <div className="mt-8 text-sm text-gray-300">
                ✔ CA | CS | Legal Experts &nbsp;&nbsp; ✔ Transparent Pricing &nbsp;&nbsp; ✔ PAN India Service
              </div>
            </div>
          </FadeIn>
        </div>

      </section>
      {/* Social Proof Section */}
      <section className="py-20 bg-[#F6F9FC] text-center">
        <h2 className="text-3xl font-semibold text-[#0A2540]">
          Trusted by 500+ Founders Across India
        </h2>

        <FadeIn delay={0.1}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div>
              <p className="text-4xl font-bold text-[#0A2540]">500+</p>
              <p className="text-[#425466] mt-2">Companies Incorporated</p>
            </div>

            <div>
              <p className="text-4xl font-bold text-[#0A2540]">98%</p>
              <p className="text-[#425466] mt-2">Client Retention</p>
            </div>

            <div>
              <p className="text-4xl font-bold text-[#0A2540]">4.9★</p>
              <p className="text-[#425466] mt-2">Client Satisfaction</p>
            </div>
          </div>
        </FadeIn>
      </section>
      {/* PROBLEM SECTION*/}
      <section className="py-24 bg-[#F2F5F9] text-center">
        <h2 className="text-4xl font-semibold text-[#0A2540]">
          Starting a Business in India Is Confusing.
        </h2>

        <div className="mt-8 space-y-4 text-[#425466] text-lg">
          <p>Too many consultants.</p>
          <p>Hidden fees.</p>
          <p>Missed compliance deadlines.</p>
          <p>Unexpected penalties.</p>
        </div>

        <p className="mt-10 text-xl font-medium text-[#0A2540]">
          You deserve better.
        </p>
      </section>
      {/* SOLUTION SECTION*/}
      <section className="py-24 bg-[#F6F9FC]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-semibold text-[#0A2540]">
              We Simplify Business Compliance for Indian Founders.
            </h2>

            <p className="mt-6 text-[#425466] text-lg">
              From company registration to monthly compliance,
              we handle everything — so you can focus on building your business.
            </p>

            <p className="mt-4 text-[#425466]">
              No jargon. No confusion. No surprises.
            </p>
          </div>

          <img
            src="/images/business-meeting.jpg"
            alt="Business Meeting"
            className="rounded-2xl shadow-xl"
          />

        </div>
      </section>
      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#F2F5F9] text-center">

        <h2 className="text-4xl font-semibold text-[#0A2540]">
          How It Works
        </h2>

        <p className="mt-4 text-lg text-[#425466]">
          A simple 3-step process to get your business compliant.
        </p>

        <FadeIn>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto px-6">

            <div>
              <div className="text-3xl font-bold text-[#635BFF]">01</div>
              <h3 className="mt-4 text-xl font-semibold text-[#0A2540]">
                Choose Your Structure
              </h3>
              <p className="mt-3 text-[#425466]">
                Select Private Limited, LLP, or other structure based on your goals.
              </p>
            </div>

            <div>
              <div className="text-3xl font-bold text-[#635BFF]">02</div>
              <h3 className="mt-4 text-xl font-semibold text-[#0A2540]">
                Share Documents
              </h3>
              <p className="mt-3 text-[#425466]">
                Upload basic KYC documents securely through our platform.
              </p>
            </div>

            <div>
              <div className="text-3xl font-bold text-[#635BFF]">03</div>
              <h3 className="mt-4 text-xl font-semibold text-[#0A2540]">
                We Handle Everything
              </h3>
              <p className="mt-3 text-[#425466]">
                Our CA & legal experts manage filings, approvals, and compliance.
              </p>
            </div>

          </div>
        </FadeIn>

        <p className="mt-16 text-lg font-medium text-[#0A2540]">
          Typical Timeline: 5–10 Working Days
        </p>
      </section>
      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-[#F6F9FC]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-4xl font-semibold text-[#0A2540]">
              Complete Corporate Compliance — All in One Place
            </h2>

            <p className="mt-4 text-lg text-[#425466]">
              From incorporation to ongoing filings, we support your business at every stage.
            </p>
          </FadeIn>


          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                Company Registration
              </h3>
              <p className="mt-4 text-[#425466]">
                Private Limited, LLP, OPC & more — fully managed documentation and filing.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                GST & Tax Compliance
              </h3>
              <p className="mt-4 text-[#425466]">
                GST registration, monthly returns, tax filings & compliance support.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                ROC & Annual Filings
              </h3>
              <p className="mt-4 text-[#425466]">
                Annual returns, director filings, and regulatory compliance handled on time.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                Accounting & Bookkeeping
              </h3>
              <p className="mt-4 text-[#425466]">
                Monthly bookkeeping, financial statements & expert advisory.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                NRI & Foreign Setup
              </h3>
              <p className="mt-4 text-[#425466]">
                Business incorporation and compliance for global founders.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                Ongoing Compliance Plans
              </h3>
              <p className="mt-4 text-[#425466]">
                Subscription-based compliance management for growing startups.
              </p>
            </div>

          </div>
        </div>
      </section>
      {/* MID PAGE CTA */}
      <section className="py-20 bg-[#0A2540] text-center text-white">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6">

            <h2 className="text-3xl md:text-4xl font-semibold">
              Ready to Start Your Business the Right Way?
            </h2>

            <p className="mt-4 text-lg text-gray-300">
              Avoid penalties, delays, and compliance headaches.
              Let our experts handle everything from day one.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#pricing">
                <button className="bg-[#635BFF] hover:bg-[#564FD8] text-white px-8 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                  Start My Company
                </button>
              </Link>

              <Link href="/contact">
                <button className="border border-white text-white px-8 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 active:translate-y-0">
                  Talk to an Expert
                </button>
              </Link>

            </div>

            <p className="mt-6 text-sm text-gray-400">
              No hidden fees. No confusing paperwork.
            </p>

          </div>
        </FadeIn>
      </section>
      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-[#F6F9FC] text-center">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-semibold text-[#0A2540]">
            Simple, Transparent Pricing
          </h2>

          <p className="mt-4 text-lg text-[#425466]">
            No hidden charges. No surprise fees.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* STARTER */}
            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                Starter
              </h3>
              <p className="mt-4 text-3xl font-bold text-[#0A2540]">
                ₹9,999
              </p>
              <p className="mt-2 text-[#425466]">
                Company Incorporation
              </p>

              <ul className="mt-6 space-y-3 text-[#425466] text-left">
                <li>✔ Private Limited Registration</li>
                <li>✔ DSC & DIN</li>
                <li>✔ PAN & TAN</li>
                <li>✔ MCA Filing</li>
              </ul>

              <button className="mt-8 w-full bg-[#635BFF] text-white py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                Get Started
              </button>
            </div>

            {/* GROWTH - Highlighted */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#635BFF] relative transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#635BFF] text-white text-xs px-3 py-1 rounded-full">
                Most Popular
              </div>

              <h3 className="text-xl font-semibold text-[#0A2540]">
                Growth
              </h3>
              <p className="mt-4 text-3xl font-bold text-[#0A2540]">
                ₹19,999
              </p>
              <p className="mt-2 text-[#425466]">
                Incorporation + 6 Months Compliance
              </p>

              <ul className="mt-6 space-y-3 text-[#425466] text-left">
                <li>✔ Everything in Starter</li>
                <li>✔ GST Registration</li>
                <li>✔ Monthly Compliance Support</li>
                <li>✔ Basic Accounting</li>
              </ul>

              <button className="mt-8 w-full bg-[#635BFF] text-white py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                Start Growing
              </button>
            </div>

            {/* COMPLETE */}
            <div className="bg-white p-8 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <h3 className="text-xl font-semibold text-[#0A2540]">
                Complete
              </h3>
              <p className="mt-4 text-3xl font-bold text-[#0A2540]">
                Custom
              </p>
              <p className="mt-2 text-[#425466]">
                Full-Service Compliance
              </p>

              <ul className="mt-6 space-y-3 text-[#425466] text-left">
                <li>✔ Incorporation</li>
                <li>✔ GST & ROC Filings</li>
                <li>✔ Accounting & Bookkeeping</li>
                <li>✔ Dedicated Compliance Manager</li>
              </ul>
              <Link href="/contact">
                <button className="mt-8 w-full border border-[#0A2540] text-[#0A2540] py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                  Contact Us
                </button>
              </Link>

            </div>

          </div>

        </div>
      </section>
      {/* FINAL CTA */}
      <section className="py-28 bg-[#0A2540] text-center text-white">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6">

            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              Build Your Business.
              <br />
              We’ll Handle the Compliance.
            </h2>

            <p className="mt-6 text-lg text-gray-300">
              Join 500+ founders who trust ILS for incorporation and ongoing compliance.
              Start today with complete transparency and expert support.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="bg-[#635BFF] hover:bg-[#564FD8] text-white px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0">
                  Incorporate My Company
                </button>
              </Link>


              <button
                onClick={() => setOpenCalendly(true)}
                className="border border-white text-white px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:bg-white hover:text-[#0A2540] hover:-translate-y-1 hover:shadow-2xl active:translate-y-0"
              >
                Schedule Consultation
              </button>
            </div>

            <p className="mt-6 text-sm text-gray-400">
              No hidden charges. No compliance stress. Just clarity.
            </p>

          </div>
        </FadeIn>
        {rootElement && (
          <PopupModal
            url="https://calendly.com/teaminvestosafe/30min"
            onModalClose={() => setOpenCalendly(false)}
            open={openCalendly}
            rootElement={rootElement}
          />
        )}
      </section>
    </>

  );
}