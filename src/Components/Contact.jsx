"use client"

import { motion } from "framer-motion"
import { Input } from "@/Components/ui/input"
import { Textarea } from "@/Components/ui/textarea"
import { Button } from "@/Components/ui/button"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white px-6">
      <div className="max-w-3xl mx-auto">
        
        <h2 className="text-3xl font-bold text-[#0071BD] mb-10 text-center">
          Contact Me
        </h2>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6"
        >
          <Input placeholder="Your Name" />
          <Input placeholder="Your Email" />
          <Textarea placeholder="Your Message" rows={5} />

          <Button className="bg-[#0071BD] text-white w-full">
            Send Message
          </Button>
        </motion.form>
      </div>
    </section>
  )
}
