import React from "react";
import { Link } from "react-router-dom";

// 🔹 Images
import phdImg from "../../assets/phd-assistance.png";
import researchImg from "../../assets/research.jpg";

export default function ResearchShowcaseSection() {
  return (
    <section className="w-full bg-white">
      {/* ===== Top Image Grid ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* PhD Assistance */}
        <div className="h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden relative">
          <img
            src={phdImg}
            alt="PhD Assistance"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/30 flex items-end">
            <div className="p-6">
              <h3 className="text-white text-2xl font-bold">
                PhD Assistance
              </h3>
              <p className="text-white/90 text-sm">
                End-to-end guidance from topic to thesis submission
              </p>
            </div>
          </div>
        </div>

        {/* Research Guidance */}
        <div className="h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden relative">
          <img
            src={researchImg}
            alt="Research Guidance"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/30 flex items-end">
            <div className="p-6">
              <h3 className="text-white text-2xl font-bold">
                Research Guidance
              </h3>
              <p className="text-white/90 text-sm">
                Expert mentoring for impactful publications
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom CTA Bar ===== */}
      <div className="bg-emerald-500 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Text */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Start Your Research Journey With Us
            </h3>
            <p className="text-emerald-100">
              We help scholars achieve academic excellence with structured guidance and expert support.
            </p>
          </div>

          {/* Button */}
          <Link
            to="/Contact"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white 
                       text-white font-semibold rounded-md 
                       hover:bg-white hover:text-emerald-600 transition"
          >
            GET RESEARCH SUPPORT
          </Link>
        </div>
      </div>
    </section>
  );
}
