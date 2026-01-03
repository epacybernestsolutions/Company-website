import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function TechnicalTraining() {
  const courses = [
    {
      title: "Python Full Stack",
      slug: "python-full-stack",
      img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1200&auto=format&fit=crop",
      icon: "🐍",
    },
    {
      title: "Java Full Stack",
      slug: "java-full-stack",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      icon: "☕",
    },
    {
      title: "MERN Full Stack",
      slug: "mern-full-stack",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
      icon: "⚛️",
    },
    {
      title: "AI & Machine Learning",
      slug: "ai-machine-learning",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
      icon: "🧠",
    },
    {
      title: "AI & Data Science",
      slug: "ai-data-science",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1200&auto=format&fit=crop",
      icon: "📊",
    },
    {
      title: "Generative AI",
  slug: "generative-ai",
  img: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1200&auto=format&fit=crop",
  icon: "🤖",
    },
    {
      title: "Cyber Security",
      slug: "cyber-security",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
      icon: "🔐",
    },
    {
      title: "Cloud & AWS",
      slug: "cloud-computing",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
      icon: "☁️",
    },
    {
        title: "IoT & Embedded Systems",
  slug: "iot-embedded",
  img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  icon: "📡",
    },
    {
      title: "EEE – MATLAB",
      slug: "eee-matlab",
      img: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1200&auto=format&fit=crop",
      icon: "⚡",
    },
    {
   title: "ECE – MATLAB",
  slug: "ece-matlab",
  img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
  icon: "📐",
},
    {
      title: "Frontend Development",
      slug: "frontend",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
      icon: "🎨",
    },
  ];

  return (
    <section className="pt-0 mt-0 bg-gradient-to-r from-green-500 via-lime-400 to-yellow-300 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-28">

        {/* ================= WHAT IS TECHNICAL TRAINING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Technical Training
          </h1>
          <p className="text-lg text-green-900 max-w-4xl mx-auto leading-relaxed">
            Technical training equips students and professionals with
            industry-ready skills through hands-on learning, real-world projects,
            modern tools, and problem-solving approaches that bridge academia and
            industry requirements.
          </p>
        </motion.div>

        {/* ================= WHY CHOOSE EPA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/20 backdrop-blur rounded-3xl p-12 shadow-xl text-green-900"
        >
          <h2 className="text-3xl font-bold mb-6">
            Why Choose EPA-Cybernest?
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            <li>✔ Industry-aligned curriculum</li>
            <li>✔ Hands-on project-based learning</li>
            <li>✔ Expert mentors and trainers</li>
            <li>✔ Real-time tools & technologies</li>
            <li>✔ Career-oriented skill development</li>
            <li>✔ Continuous guidance & support</li>
          </ul>
        </motion.div>

        {/* ================= COURSES OFFERED ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-16">
            Courses Offered
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Floating Icon */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute top-4 right-4 h-12 w-12 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl shadow-lg"
                >
                  {course.icon}
                </motion.div>

                <img
                  src={course.img}
                  alt={course.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold">
                    {course.title}
                  </h3>

                  <Link
                    to={`/technologies/${course.slug}`}
                    className="inline-block mt-2 px-6 py-3 bg-gradient-to-r from-green-500 to-yellow-400 text-white rounded-md font-semibold hover:opacity-90 transition"
                  >
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
