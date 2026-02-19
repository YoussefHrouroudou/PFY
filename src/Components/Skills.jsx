"use client"

import { motion } from "framer-motion"

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Tailwind CSS", level: 92 },
  { name: "JavaScript", level: 88 },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#D9E9F6] px-6">
      <div className="max-w-5xl mx-auto">
        
        <h2 className="text-3xl font-bold text-[#0071BD] mb-10 text-center">
          Skills
        </h2>

        <div className="space-y-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">{skill.name}</span>
                <span className="text-[#0071BD] font-semibold">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full bg-white rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  className="h-3 rounded-full bg-[#0071BD]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
