"use client"

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-12 py-[18px] border-b border-[#D7263D]/20"
      style={{ background: "rgba(10,8,14,0.75)", backdropFilter: "blur(14px)" }}
    >
      <div className="font-bold text-xl text-[#D7263D] tracking-widest" style={{ fontFamily: "Syne, sans-serif" }}>
        YH
      </div>
      <ul className="flex gap-8 list-none">
        {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium tracking-widest uppercase text-[#9b94a8] hover:text-[#D7263D] transition-colors duration-200"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}


