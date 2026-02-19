"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button";
const projects = [
  {
    title: "AUREX PROJECT",
    desc: "E-commerce platform for gaming accessories. Features product listings, shopping cart, and a modern UI designed for gamers.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    image: "src/assets/img1.png",
    github: "https://github.com/DevNestOrg/AUREX",

  },
  {
    title: "DARLUX LANDING PAGE",
    desc: "Clean and responsive landing page built with HTML and CSS. Focused on elegant design and smooth user experience.",
    tech: ["html", "css"],
    image: "src/assets/img3.png",
    github: "https://github.com/DevNestOrg/DARLUX",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl font-bold text-[#0071BD] mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="border-[#0071BD]/20">
                <CardContent className="p-6">
                  <img
                src={project.image}
                alt={project.github}
                className="h-40 w-full object-cover rounded-lg mb-4"
                 />

                  <h3 className="text-xl font-semibold text-[#0071BD]">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 mt-2">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-sm bg-[#D9E9F6] text-[#0071BD] rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button className="mt-6 bg-[#0071BD] text-white">
                      View Project
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
