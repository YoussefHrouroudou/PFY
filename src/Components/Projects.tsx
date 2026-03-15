"use client"

import { motion } from "framer-motion"
import { Button } from "@/Components/ui/button"
import img1 from "@/assets/img1.png"
import img3 from "@/assets/img3.png"

const projects = [
  {
    title: "AUREX PROJECT",
    desc: "E-commerce platform for gaming accessories. Features product listings, shopping cart, and a modern UI designed for gamers.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    image: img1,
    github: "https://github.com/DevNestOrg/AUREX",
  },
  {
    title: "DARLUX LANDING PAGE",
    desc: "Clean and responsive landing page built with HTML and CSS. Focused on elegant design and smooth user experience.",
    tech: ["HTML", "CSS"],
    image: img3,
    github: "https://github.com/DevNestOrg/DARLUX",
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-[2] py-28 px-6"
      style={{ background: "rgba(10,8,14,0.55)", backdropFilter: "blur(10px)" }}
    >
      <h2
        className="text-3xl md:text-4xl font-extrabold text-[#D7263D] text-center mb-14"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        Projects
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-md border border-[#D7263D]/20 overflow-hidden hover:-translate-y-2 transition-transform duration-300"
            style={{
              background: "rgba(10,8,14,0.7)",
              backdropFilter: "blur(12px)",
            }}
            whileHover={{ boxShadow: "0 16px 60px rgba(215,38,61,0.2)" }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-44 object-cover"
            />
            <div className="p-6">
              <h3
                className="text-lg font-bold text-white mb-2 tracking-wide"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {project.title}
              </h3>
              <p className="text-[#9b94a8] text-sm leading-relaxed mb-4">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-full text-[#e8e4ef] border border-[#D7263D]/20"
                    style={{ background: "rgba(215,38,61,0.1)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Button
                  className="bg-[#D7263D] text-white hover:bg-[#B91E33] text-sm uppercase tracking-widest font-semibold"
                  style={{ boxShadow: "0 0 16px rgba(215,38,61,0.3)" }}
                >
                  View Project →
                </Button>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
