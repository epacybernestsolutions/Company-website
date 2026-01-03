import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-white rounded-3xl p-12 md:p-16 overflow-hidden border border-slate-200 shadow-xl"
        >
          {/* 🌤 Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1.5s" }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_theme(colors.white)_0%,_transparent_70%)] opacity-80" />
          </div>

          <div className="relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 border border-cyan-200 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <span className="text-sm font-medium text-cyan-700">
                Ready to Transform?
              </span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 max-w-3xl mx-auto">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Extraordinary
              </span>{" "}
              Together
            </h2>

            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
              Whether you need cutting-edge software, innovative hardware
              solutions, or AI-powered systems, we're here to turn your vision
              into reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 
                bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 
                text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/30"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 
                bg-white border border-slate-300 hover:border-cyan-500 
                text-slate-800 font-semibold rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
