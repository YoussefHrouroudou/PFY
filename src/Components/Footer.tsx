import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa"

export default function Footer() {
  return (
    <footer
      className="relative z-[2] py-8 px-12 text-center border-t border-[#D7263D]/20"
      style={{ background: "rgba(10,8,14,0.8)", backdropFilter: "blur(12px)" }}
    >
      <p className="text-[#9b94a8] text-sm mb-4">
        © {new Date().getFullYear()} Youssef Hrouroudou. All rights reserved.
      </p>
      <div className="flex gap-6 justify-center text-xl">
        <a
          href="https://www.linkedin.com/in/youssef-hrouroudou/?locale=fr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9b94a8] hover:text-[#D7263D] hover:-translate-y-1 transition-all duration-200"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/YoussefHrouroudou"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9b94a8] hover:text-[#D7263D] hover:-translate-y-1 transition-all duration-200"
        >
          <FaGithub />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9b94a8] hover:text-[#D7263D] hover:-translate-y-1 transition-all duration-200"
        >
          <FaTwitter />
        </a>
      </div>
    </footer>
  )
}
