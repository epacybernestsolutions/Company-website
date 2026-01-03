import React, { useState, useEffect, useRef, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedGlobe from "./AnimatedGlobe";

// ✅ Local images
import softwareDevImg from "../../assets/software-development.jfif";
import mobileImg from "../../assets/mobile.avif";
import webImg from "../../assets/web.webp";
import productImg from "../../assets/product.avif";
import responsiveImg from "../../assets/responsive.jpg";
import marketingImg from "../../assets/marketing.jpg";
import designImg from "../../assets/design.jpg";
import paperImg from "../../assets/paper.jpg";
import thesisImg from "../../assets/thesis.jfif";


const slides = [
  {
    title: "Software Development Company",
    subtitle: "Building scalable, secure, and innovative digital solutions.",
    image: softwareDevImg,
  },
  {
    title: "Mobile Application Development",
    subtitle: "High-performance mobile apps for Android and iOS platforms.",
    image: mobileImg,
  },
  {
    title: "Web Development",
    subtitle: "Modern, fast, and reliable web solutions for your business.",
    image: webImg,
  },
  {
    title: "Product Development",
    subtitle: "From idea to launch — we build products that scale.",
    image: productImg,
  },
  {
    title: "Responsive Website Design",
    subtitle: "Seamless experience across all devices and screens.",
    image: responsiveImg,
  },
  {
    title: "Digital Marketing",
    subtitle: "Grow your brand and reach the right audience digitally.",
    image: marketingImg,
  },
  {
    title: "Web & Graphic Design",
    subtitle: "Creative designs that elevate your brand identity.",
    image: designImg,
  },
  {
  title: "Paper Writeups & Publications",
  subtitle: "Professional research paper drafting and publication support in reputed journals and conferences.",
  image: paperImg,
},
{
  title: "Research Thesis & Submission",
  subtitle: "End-to-end guidance for thesis writing, formatting, and successful academic submission.",
  image: thesisImg,
},


];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timeoutRef = useRef(null);
  const delay = 7000; // ✅ 7 seconds per slide

  useEffect(() => {
    if (!paused) {
      timeoutRef.current = setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length);
      }, delay);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [index, paused]);

  const prev = () =>
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const next = () =>
    setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
  className="relative w-full overflow-hidden bg-slate-950 min-h-screen"
>

      {/* 🔹 Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[index].image}
            src={slides[index].image}
            alt={slides[index].title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.8, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-slate-950/50" />
      </div>

      {/* 🔹 Manual Arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-cyan-600 transition"
      >
        <ArrowLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-cyan-600 transition"
      >
        <ArrowRight className="w-6 h-6 text-white" />
      </button>

      {/* 🔹 Foreground Content */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[index].title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                {slides[index].title}
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0">
                {slides[index].subtitle}
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <Link
                  to="/Services"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
                >
                  Explore Services
                </Link>
                <Link
                  to="/Contact"
                  className="px-8 py-4 bg-slate-800 text-white rounded-full border border-slate-700 hover:bg-slate-700 transition"
                >
                  Get in Touch
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Animated Globe (Fixed) */}
          <div className="relative h-[420px] sm:h-[500px] lg:h-[560px]">
            <Suspense
              fallback={
                <div className="w-full h-full bg-cyan-500/10 rounded-full animate-pulse" />
              }
            >
              <AnimatedGlobe />
            </Suspense>
          </div>
        </div>
      </div>

      {/* 🔹 Bottom Curve */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H0Z"
            className="fill-slate-950"
          />
        </svg>
      </div>
    </section>
  );
}
