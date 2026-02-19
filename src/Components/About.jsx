"use client"

import { motion } from "framer-motion"
import { BorderBeam } from "./ui/border-beam"

const techs = [
  // Languages
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",

  // Frameworks & Libraries
  "React",
  "Next.js",
  "Framer Motion",

  // Styling
  "Tailwind CSS",
  "Bootstrap",
  "shadcn/ui",

  // Tools & Workflow
  "Git",
  "GitHub",
  "Figma",
  "Vercel",
  "VS Code",
  "Responsive Design",
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div className="relative rounded-xl overflow-hidden">
          <BorderBeam duration={8} size={100} />
          <motion.img
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            src="src/assets/yousssef.png"
            alt="Profile"
            className="rounded-xl border-4 border-[#0071BD]/20 w-full h-120 object-cover"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl font-bold text-[#0071BD] mb-4">
            About Me
          </h2>

          <p className="text-gray-700 mb-6">
            Passionné par le développement front-end, je crée des applications web modernes, performantes et élégantes. Je maîtrise React, Next.js, TypeScript et Tailwind CSS, et je m'efforce de combiner design soigné et expérience utilisateur optimale. Toujours curieux des nouvelles technologies, je cherche à transformer les idées en interfaces interactives et intuitives.
          </p>

          <div className="flex flex-wrap gap-3">
            {techs.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-[#D9E9F6] text-[#0071BD] rounded-full text-sm"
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