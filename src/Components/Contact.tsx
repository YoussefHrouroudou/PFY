"use client"

import { motion } from "framer-motion"
import { Input } from "@/Components/ui/input"
import { Textarea } from "@/Components/ui/textarea"
import { Button } from "@/Components/ui/button"

export default function Contact() {
  return (
    <section id="contact" className="relative z-[2] py-28 px-6">
      <h2
        className="text-3xl md:text-4xl font-extrabold text-[#D7263D] text-center mb-14"
        style={{ fontFamily: "Syne, sans-serif" }}
      >
        Contact Me
      </h2>

      <motion.div
        className="max-w-xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <Input
            placeholder="Your Name"
            className="text-white placeholder:text-[#9b94a8] bg-white/[0.04] border-white/10 focus:border-[#D7263D] transition-colors"
          />
          <Input
            type="email"
            placeholder="Your Email"
            className="text-white placeholder:text-[#9b94a8] bg-white/[0.04] border-white/10 focus:border-[#D7263D] transition-colors"
          />
          <Textarea
            placeholder="Your Message"
            rows={5}
            className="text-white placeholder:text-[#9b94a8] bg-white/[0.04] border-white/10 focus:border-[#D7263D] transition-colors resize-none"
          />
          <Button
            type="submit"
            className="bg-[#D7263D] text-white hover:bg-[#B91E33] w-full uppercase tracking-widest font-semibold py-5 text-sm"
            style={{ boxShadow: "0 0 24px rgba(215,38,61,0.35)" }}
          >
            Send Message
          </Button>
        </form>
      </motion.div>
    </section>
  )
}
