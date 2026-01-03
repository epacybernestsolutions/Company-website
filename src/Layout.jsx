import React from "react";
import Navbar from "./Components/website/Navbar";
import Footer from "./Components/website/Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="pt-[120px]">{children}</main>
      <Footer />
    </div>
  );
}
