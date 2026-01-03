import React from "react";
import { motion } from "framer-motion";

export default function HomeAboutSection() {
  return (
    <section className="relative bg-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6"
        >
          WELCOME TO <br />
          <span className="text-cyan-600">
            EPA-CYBERNEST SOLUTIONS PRIVATE LIMITED
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed text-justify"
        >
          <p>
            Established in <strong>2025</strong>,{" "}
            <strong>EPA-Cybernest Solutions Private Limited</strong> is a
            next-generation technology company committed to empowering
            businesses through innovation, security, and intelligent digital
            solutions. Founded with a vision to build a cyber-resilient and
            AI-driven future, EPA-Cybernest has rapidly positioned itself as a
            trusted partner for organizations seeking to thrive in an
            increasingly connected world. Under the leadership of{" "}
            <strong>Founder and Managing Director, Mr. Prashanth Reddy Bheemreddy</strong>,
            the company is driven by a strong entrepreneurial spirit and a
            passion for technological excellence.
          </p>

          <p>
            From inception, EPA-Cybernest has focused on delivering{" "}
            <strong>
              cutting-edge software solutions, cybersecurity services, and
              digital transformation strategies
            </strong>{" "}
            that help enterprises adapt, innovate, and scale. Our expertise
            spans across AI & machine learning, cloud computing, full-stack
            development, DevOps automation, data analytics, and enterprise
            application development, enabling us to design solutions that are
            robust, scalable, and future-ready.
          </p>

          <p>
            At EPA-Cybernest, innovation is at the core of everything we do. We
            specialize in building intelligent platforms that integrate{" "}
            <strong>
              AI-powered automation, secure cloud-native architectures, IoT
              solutions, blockchain-enabled systems, and advanced cybersecurity
              frameworks
            </strong>{" "}
            to safeguard digital assets while accelerating business growth. Our
            customer-centric approach allows us to deeply understand challenges
            and craft tailor-made solutions that deliver real impact.
          </p>

          <p>
            Guided by the visionary leadership of Mr. Prashanth Reddy
            Bheemreddy, EPA-Cybernest is committed to fostering a culture of
            excellence, integrity, and continuous learning. Our team of skilled
            engineers and consultants work collaboratively to transform ideas
            into impactful digital products and long-term value.
          </p>

          <p>
            Looking ahead, <strong>EPA-Cybernest Solutions Private Limited</strong>{" "}
            aspires to become a global leader in cybersecurity and intelligent
            digital solutions. With a strong foundation laid in 2025 and a bold
            vision for the future, we remain dedicated to shaping a secure,
            smart, and digitally empowered tomorrow.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
