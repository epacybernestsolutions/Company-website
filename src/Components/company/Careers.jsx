import React from "react";
import { motion } from "framer-motion";

// Images
import heroImg from "../../assets/career-hero.jpg";
import empowerImg from "../../assets/career-empower.webp";
import badge1 from "../../assets/badge1.webp";
import badge2 from "../../assets/badge2.webp";
import badge3 from "../../assets/logo.png";

export default function Careers() {
  return (
    <div className="w-full overflow-hidden">

      {/* ======================================================
          HERO SECTION
      ====================================================== */}
      <section className="bg-[#063970] text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm uppercase tracking-wider text-sky-300">
              Explore Exciting Career Opportunities
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mt-4 mb-6">
              Fuel Your Passion and <br />
              Propel Your Career
            </h1>

            <p className="text-slate-200 max-w-xl mb-8">
              Join EPA-Cybernest and connect with innovators shaping the future of
              technology. Grow your skills, work on impactful projects, and
              accelerate your professional journey with us.
            </p>

            <div className="flex gap-10 mt-10">
              <div>
                <h3 className="text-3xl font-bold">10+</h3>
                <p className="text-sm text-slate-300">Projects</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">15+</h3>
                <p className="text-sm text-slate-300">Experts</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">100%</h3>
                <p className="text-sm text-slate-300">Growth Focus</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <div className="absolute w-80 h-80 bg-sky-500/20 rounded-full blur-3xl"></div>
            <img
              src={heroImg}
              alt="Careers at EPA-Cybernest"
              className="relative z-10 w-[360px] md:w-[420px]"
            />
          </motion.div>
        </div>
      </section>

      {/* ======================================================
          READY TO REVOLUTIONIZE SECTION
      ====================================================== */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Ready to Revolutionize Your Career, Your Life, the World?
            </h2>
            <div className="w-12 h-1 bg-sky-600 mb-6"></div>

            <p className="text-slate-600 mb-4">
              At EPA-Cybernest, we believe in igniting creativity that reshapes
              industries and lives. Join a team that pioneers digital
              engineering, AI solutions, and scalable platforms.
            </p>

            <p className="text-slate-600 mb-4">
              You will have the opportunity to innovate, learn continuously,
              and drive meaningful change while contributing to cutting-edge
              technologies.
            </p>

            <p className="text-slate-600">
              Discover how you can make an impact and grow with us.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6 flex-wrap justify-center md:justify-end"
          >
            <img src={badge1} alt="Badge 1" className="w-28" />
            <img src={badge2} alt="Badge 2" className="w-28" />
            <img src={badge3} alt="Badge 3" className="w-28" />
          </motion.div>
        </div>
      </section>

      {/* ======================================================
          QUOTE STRIP
      ====================================================== */}
      <section className="bg-[#0694b8] py-16">
        <div className="max-w-5xl mx-auto px-6 text-white">
          <p className="text-lg md:text-xl font-semibold">
            “If you are dedicated to your craft and want to rapidly advance your
            career, there is no better place than EPA-Cybernest.”
          </p>
          <p className="mt-4 text-sm text-sky-100">
            — Leadership Team, EPA-Cybernest
          </p>
        </div>
      </section>

      {/* ======================================================
          INCLUSIVE DIVERSE TEAM SECTION (USING BADGES)
      ====================================================== */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#063970]">
              Be Part of an Inclusive, Diverse Team
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-slate-600">
              Join EPA-Cybernest and collaborate with a rich tapestry of talents
              from diverse backgrounds and industries. Your unique perspective
              will enrich our collective efforts for global impact.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">

            {/* Badge 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
             <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg mb-6">
              <img
                src={badge1}
                alt="Achieve Impact"
                className="w-full h-full object-cover"
              />
            </div>

              <h3 className="text-lg font-bold text-[#063970] mb-3">
                Achieve Tangible Impact
              </h3>
              <p className="text-slate-600 text-sm max-w-xs">
                We embody relentless dedication that fuels success and drives
                industry leadership through meaningful outcomes.
              </p>
            </motion.div>

            {/* Badge 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg mb-6">
                <img
                  src={badge2}
                  alt="Elevate Your Career"
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-lg font-bold text-[#063970] mb-3">
                Elevate Your Career
              </h3>
              <p className="text-slate-600 text-sm max-w-xs">
                Your talent will be celebrated as you advance your career and
                shape the future with our guidance.
              </p>
            </motion.div>

            {/* Badge 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg mb-6 bg-black flex items-center justify-center">
                <img
                  src={badge3}
                  alt="Ignite Your Passion"
                  className="w-full h-full object-cover"
                />
              </div>


              <h3 className="text-lg font-bold text-[#063970] mb-3">
                Ignite Your Passion
              </h3>
              <p className="text-slate-600 text-sm max-w-xs">
                Explore abundant opportunities and embark on a transformative
                journey that ignites your passion with us.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ======================================================
          EMPOWER YOUR CAREER SECTION
      ====================================================== */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Empower Your Career with EPA-Cybernest
            </h2>
            <div className="w-12 h-1 bg-sky-600 mb-6"></div>

            <p className="text-slate-600 mb-4">
              EPA-Cybernest connects aspiring talent with real-world projects
              across AI, full-stack development, cloud systems, and automation.
            </p>

            <p className="text-slate-600 mb-4">
              Our culture prioritizes accessibility, mentorship, and continuous
              improvement, enabling you to unlock your true potential.
            </p>

            <p className="text-slate-600">
              Take the next step in your professional journey and grow with a
              team that values innovation and impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={empowerImg}
              alt="Empower your career"
              className="w-[360px] md:w-[420px]"
            />
          </motion.div>

        </div>
      </section>

    </div>
  );
}
