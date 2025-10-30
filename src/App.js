import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Features from "./components/Features";
import Settlement from "./components/Settlement";
import Liquidity from "./components/Liquidity";
import Security from "./components/Security";
import API from "./components/API";
import Insights from "./components/Insights";
import Compliance from "./components/Compliance";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { motion } from "framer-motion";

export default function App() {
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const revealSection = () => {
      const triggerBottom = window.innerHeight * 0.85;

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
          section.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", revealSection);
    revealSection();
    return () => window.removeEventListener("scroll", revealSection);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0e0717] text-[#f5f3ff] font-['Pretendard','Inter','sans-serif']">
      {/* 💜 전역 오로라 */}
      <motion.div
        className="fixed inset-0 z-0 pointer-events-none"
        animate={{
          backgroundPosition: [
            "0% 0%",
            "100% 50%",
            "0% 100%",
            "100% 50%",
            "0% 0%",
          ],
        }}
        transition={{
          duration: 150,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "linear-gradient(120deg, rgba(157,125,252,0.25), rgba(139,92,246,0.20), rgba(192,132,252,0.25))",
          backgroundSize: "400% 400%",
          filter: "blur(80px)",
        }}
      />

      {/* 💎 메인 구조 */}
      <div className="relative z-10 backdrop-blur-[2px] bg-[#0e0717]/50">
        <Navbar />

        <main className="space-y-32 md:space-y-40">
          <Hero />
          <Partners />
          <Features />
          <Settlement />
          <Liquidity />
          <Security />
          <API />
          <Insights />
          <Compliance />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
