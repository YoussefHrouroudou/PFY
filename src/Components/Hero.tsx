"use client"

import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Button } from "@/Components/ui/button"
import cv from "../assets/CV youssef Hrouroudou.pdf"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 z-[2]"
    >
      <div
        className="max-w-2xl w-full px-16 py-14 rounded-md border border-[#D7263D]/20"
        style={{
          background: "rgba(10,8,14,0.62)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 80px rgba(215,38,61,0.08)",
          animation: "fadeUp 0.9s ease both",
        }}
      >
        {/* Tag */}
        <div className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-[#D7263D] border border-[#D7263D]/20 px-4 py-1 rounded-full mb-6">
          Frontend Developer & Designer
        </div>

        {/* Name */}
        <h1
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight"
          style={{
            fontFamily: "Syne, sans-serif",
            textShadow: "0 0 50px rgba(215,38,61,0.35)",
            animation: "glitch 6s infinite",
          }}
        >
          I'm <span className="text-[#D7263D]">Youssef</span>
          <br />Hrouroudou
        </h1>

        <p className="mt-3 text-base font-semibold text-[#9b94a8] tracking-wider">
          Building modern, performant & elegant web experiences
        </p>

        {/* Social Icons */}
        <div className="flex gap-5 justify-center my-6">
          <a
            href="https://github.com/YoussefHrouroudou"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D7263D]/20 text-[#D7263D] hover:bg-[#D7263D] hover:text-white hover:-translate-y-1 transition-all duration-200"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/youssef-hrouroudou/?locale=fr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D7263D]/20 text-[#D7263D] hover:bg-[#D7263D] hover:text-white hover:-translate-y-1 transition-all duration-200"
          >
            <FaLinkedin size={18} />
          </a>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <a href={cv} download>
            <Button
              className="bg-[#D7263D] text-white hover:bg-[#B91E33] flex items-center gap-2 uppercase tracking-widest text-sm font-semibold px-8"
              style={{ boxShadow: "0 0 24px rgba(215,38,61,0.35)" }}
            >
              My CV
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0 0l-4-4m4 4l4-4M12 4v8" />
              </svg>
            </Button>
          </a>
          <a href="#contact">
            <Button
              variant="outline"
              className="border border-white/20 text-white hover:border-[#D7263D] hover:text-[#D7263D] bg-transparent uppercase tracking-widest text-sm font-semibold px-8"
            >
              Contact
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll arrow */}
      <a
        href="#about"
        className="absolute bottom-10 text-[#9b94a8] text-2xl animate-bounce"
      >
        ↓
      </a>

      {/* Keyframes injected globally via style tag */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes glitch {
          0%,92%,100% { clip-path: none; transform: none; }
          93% { clip-path: inset(20% 0 60% 0); transform: translateX(-4px); color: #ff4060; }
          96% { clip-path: inset(60% 0 10% 0); transform: translateX(4px); }
          99% { clip-path: none; transform: none; }
        }
      `}</style>
    </section>
  )
}
