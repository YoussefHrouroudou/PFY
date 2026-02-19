"use client"

import { Button } from "@/Components/ui/button"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import cv from "../assets/CV youssef Hrouroudou.pdf"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center bg-white px-6"
    >
      {/* Name */}
      <h1 className="text-5xl md:text-7xl font-bold text-[#0071BD] mb-4">
        I'm Youssef Hrouroudou
      </h1>

      {/* Social Icons */}
      <div className="flex gap-6 mb-8 text-[#0071BD] text-xl justify-center">
        <a
          href="https://github.com/YoussefHrouroudou"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/youssef-hrouroudou/?locale=fr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        
        {/* Download CV */}
        <a href={cv} download>
          <Button className="bg-[#0071BD] text-white hover:bg-[#005fa3] flex items-center gap-2">
            MY CV
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0 0l-4-4m4 4l4-4M12 4v8"
              />
            </svg>
          </Button>
        </a>

        {/* Contact Button */}
        <Button className="border border-[#0071BD] text-[#0071BD] hover:bg-[#0071BD] hover:text-white">
          Contact
        </Button>

      </div>

      {/* Scroll Down Arrow */}
      <a
        href="#about"
        className="absolute bottom-10 animate-bounce text-[#0071BD] text-2xl"
      >
        ↓
      </a>
    </section>
  )
}
