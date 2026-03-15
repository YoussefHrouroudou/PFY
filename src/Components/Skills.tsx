"use client"

import { motion } from "framer-motion"

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript",      level: 85 },
  { name: "Tailwind CSS",    level: 92 },
  { name: "JavaScript",      level: 88 },
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-[2] py-28 px-6">
      <h2
        className="text-3xl md:text-4xl font-extrabold text-[#D7263D] text-center mb-14"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        Skills
      </h2>

      <div className="max-w-2xl mx-auto space-y-8">
        {skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-2">
              <span className="text-[#e8e4ef] text-sm font-medium">{skill.name}</span>
              <span className="text-[#D7263D] font-bold text-sm">{skill.level}%</span>
            </div>
            <div className="w-full h-[6px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #B91E33, #D7263D)",
                  boxShadow: "0 0 10px rgba(215,38,61,0.4)",
                }}
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.4, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
