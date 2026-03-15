"use client"

import { motion } from "framer-motion"
import { BorderBeam } from "./ui/border-beam"
import profile from "../assets/img5.png"

const techs = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js",
  "Framer Motion", "Tailwind CSS", "Bootstrap", "shadcn/ui",
  "Git", "GitHub", "Figma", "Vercel", "VS Code", "Responsive Design",
]

export default function About() {
  return (
    <section
      id="about"
      className="relative z-[2] py-28 px-6"
      style={{ background: "rgba(10,8,14,0.55)", backdropFilter: "blur(10px)" }}
    >
      <h2
        className="text-3xl md:text-4xl font-extrabold text-[#D7263D] text-center mb-14"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        About Me
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 flex items-center justify-center">
            <BorderBeam duration={8} size={180} className="rounded-full" />
            <motion.img
              src={profile}
              alt="Youssef Hrouroudou"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="w-64 h-64 object-cover rounded-full border-4 border-[#0f0d10] z-10 shadow-xl"
              style={{ boxShadow: "0 0 40px rgba(215,38,61,0.3)" }}
            />
          </div>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[#9b94a8] mb-4 leading-relaxed text-sm">
            Passionné par le développement front-end, je crée des applications web modernes,
            performantes et élégantes. Je maîtrise React, Next.js, TypeScript et Tailwind CSS,
            et je m'efforce de combiner design soigné et expérience utilisateur optimale.
          </p>
          <p className="text-[#9b94a8] mb-8 leading-relaxed text-sm">
            Toujours curieux des nouvelles technologies, je cherche à transformer les idées
            en interfaces interactives et intuitives.
          </p>

          <div className="flex flex-wrap gap-3">
            {techs.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-sm font-medium text-[#e8e4ef] rounded-full border border-[#D7263D]/20 hover:bg-[#D7263D] hover:text-white hover:border-[#D7263D] hover:scale-105 transition-all duration-200 cursor-default"
                style={{ background: "rgba(215,38,61,0.08)" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
