import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  ArrowUp,
} from "lucide-react";

import LOGO_URL from "../../assets/logo.png";

const footerLinks = {
  company: [
    { name: "About EPA Cybernest", href: "/company/about" },
    { name: "Careers", href: "/company/careers" },
    { name: "Success Stories", href: "/company/success-stories" },
    { name: "Employees Speak", href: "/company/employees-speak" },
    { name: "Manager’s Message", href: "/company/manager-message" },
    { name: "Board of Directors", href: "/company/board-of-directors" },
    { name: "Company Registration", href: "/company/registration" },
  ],
  solutions: [
    { name: "Services", href: "/services" },
    { name: "Technologies", href: "/technologies" },
    { name: "Applications", href: "/applications" },
    { name: "Research", href: "/research" },
  ],
  resources: [
    { name: "Case Studies", href: "/services" },
    { name: "Training Programs", href: "/services" },
    { name: "FAQ", href: "/contact" },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Top Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src={LOGO_URL}
              alt="EPA Cybernest"
              className="h-20 sm:h-16 lg:h-20 w-auto object-contain mb-6"
            />

            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              EPA-Cybernest Solutions Pvt Ltd is a technology-driven organization
              delivering intelligent software, AI, IoT, robotics, and research
              solutions since 2025.
            </p>

            <div className="flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-cyan-600 flex items-center justify-center transition-colors group"
                >
                  <Icon className="w-4 h-4 text-slate-300 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-3 gap-6 py-8 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <Phone className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Call Us</p>
              <p className="text-white font-medium">
                +91 9160006006
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <Mail className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Email Us</p>
              <p className="text-white font-medium">
                info@epacybernextsolutions.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Location</p>
              <p className="text-white font-medium">
                Hyderabad, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-slate-800">
          <p className="text-slate-400 text-sm">
            © 2025 EPA-Cybernest Solutions Pvt Ltd. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 w-10 h-10 rounded-full bg-cyan-600 hover:bg-cyan-500 flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
