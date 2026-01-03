import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LOGO_URL from "../../assets/logo.png";

/* ================= NAV LINKS ================= */

const navLinks = [
  { name: "Home", href: "" },

  {
    name: "Company",
    href: "company/about",
    dropdown: [
      { name: "About EPA Cybernest", href: "company/about" },
      { name: "Careers", href: "company/careers" },
      { name: "Success Stories", href: "company/success-stories" },
      { name: "Employees Speak", href: "company/employees-speak" },
      { name: "Manager's Message", href: "company/manager-message" },
      { name: "Board of Directors", href: "company/board-of-directors" },
      { name: "Company Registration", href: "company/registration" },
    ],
  },

  {
    name: "Services",
    href: "services",
    dropdown: [
      { name: "Product Development", href: "services/product-development" },
      { name: "Web Applications", href: "services/web-applications" },
      { name: "Mobile App Development", href: "services/mobile-app-development" },
      { name: "AI Automation", href: "services/ai-projects" },
      { name: "Web Design & Deployment", href: "services/web-design-deployment" },
      { name: "PhD Assistance", href: "services/phd-assistance" },
      { name: "Paper Publications", href: "services/paper-publications" },
      { name: "Technical Training", href: "services/technical-training" },
    ],
  },

  /* ===== TECHNOLOGIES (MEGA MENU ONLY) ===== */
  {
    name: "Technologies",
    href: "technologies",
    mega: true,
    dropdown: [
      {
        title: "Full Stack",
        items: [
          { name: "Python Full Stack", href: "technologies/python-full-stack" },
          { name: "Java Full Stack", href: "technologies/java-full-stack" },
          { name: "MERN Full Stack", href: "technologies/mern-full-stack" },
          { name: "Frontend Development", href: "technologies/frontend" },
        ],
      },
      {
        title: "AI, Cloud & Core",
        items: [
          { name: "AI & Machine Learning", href: "technologies/ai-machine-learning" },
          { name: "AI & Data Science", href: "technologies/ai-data-science" },
          { name: "Generative AI", href: "technologies/generative-ai" },
          { name: "Deep Learning", href: "technologies/deep-learning" },
          { name: "Cloud Computing", href: "technologies/cloud-computing" },
          { name: "AWS", href: "technologies/aws" },
          { name: "Cyber Security", href: "technologies/cyber-security" },
          { name: "IoT", href: "technologies/iot" },
          { name: "Embedded Systems", href: "technologies/embedded-systems" },
          { name: "EEE – MATLAB", href: "technologies/eee-matlab" },
          { name: "ECE – MATLAB", href: "technologies/ece-matlab" },
          { name: "VLSI", href: "technologies/vlsi" },
        ],
      },
    ],
  },

  {
  name: "Industries",
  href: "industries",
  dropdown: [
    { name: "Healthcare", href: "industries/healthcare" },
    { name: "Retail Sector", href: "industries/retail" },
    { name: "Real Estate", href: "industries/real-estate" },
    { name: "Manufacturing", href: "industries/manufacturing" },
    { name: "Education & E-Learning", href: "industries/education-elearning" },
    { name: "Logistics", href: "industries/logistics" },
    { name: "Travel & Hospitality", href: "industries/travel-hospitality" },
    { name: "Robotics", href: "industries/robotics" },
  ],
},

  { name: "Clients", href: "clients" },
  { name: "Hire Us", href: "hire-us" },
  { name: "Contact", href: "contact" },
];

/* ================= NAVBAR ================= */

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-slate-950 shadow-lg">
      {/* ===== TOP INFO BAR ===== */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-300 text-sm">
        <div className="max-w-7xl mx-auto px-6 h-8 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-cyan-400" />
              +91 9160006006 / 9182344936
            </span>
            <span className="hidden md:flex items-center gap-2">
              <Mail className="w-4 h-4 text-cyan-400" />
              info@epacybernestsolutions.com
            </span>
          </div>
          <div className="flex gap-3">
            {[Facebook, Linkedin, Instagram, Twitter, Youtube].map((Icon, i) => (
              <Icon
                key={i}
                className="w-4 h-4 text-slate-400 hover:text-cyan-400 cursor-pointer transition"
              />
            ))}
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVBAR ===== */}
      <nav className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
          <img src={LOGO_URL} alt="EPA Cybernest" className="h-16" />

          {/* ===== DESKTOP MENU ===== */}
          <div className="hidden lg:flex gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={`/${link.href}`}
                  className="px-6 py-4 font-bold text-slate-200 hover:text-cyan-400 transition flex items-center gap-1"
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* ===== DROPDOWNS ===== */}
                <AnimatePresence>
                  {activeDropdown === link.name && link.dropdown && (
                    link.mega ? (
                      /* ===== TECHNOLOGIES MEGA MENU ===== */
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-2 w-[640px] bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-6"
                      >
                        <div className="grid grid-cols-2 gap-8">
                          {link.dropdown.map((section) => (
                            <div key={section.title}>
                              <p className="font-bold text-cyan-400 mb-3 uppercase text-sm">
                                {section.title}
                              </p>
                              {section.items.map((item) => (
                                <Link
                                  key={item.name}
                                  to={`/${item.href}`}
                                  className="block py-2 text-sm text-slate-300 hover:text-cyan-400 transition"
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      /* ===== SIMPLE DROPDOWNS (UNCHANGED STRUCTURE) ===== */
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={`/${item.href}`}
                            className="block px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* ===== CTA + MOBILE ===== */}
          <div className="flex gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow"
            >
              Get Started
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-slate-200"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
