import { useEffect, useRef } from "react"
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import About from "./Components/About"
import Skills from "./Components/Skills"
import Projects from "./Components/Projects"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"

function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const FONT_SIZE = 15
    const CHARS = "01アイウエオカキクケコサシスセソABCDEF{}[]<>/\\|=+-*#@!?0123456789"

    let W: number, H: number, cols: number
    let drops: number[] = []
    let speeds: number[] = []
    let animId: number
    const brightSet = new Set<number>()

    function refreshBright() {
      brightSet.clear()
      const n = Math.floor(cols * 0.08)
      for (let i = 0; i < n; i++) brightSet.add(Math.floor(Math.random() * cols))
    }

    function init() {
      W = canvas!.width = window.innerWidth
      H = canvas!.height = window.innerHeight
      cols = Math.floor(W / FONT_SIZE)
      drops = Array.from({ length: cols }, () => Math.random() * (-H / FONT_SIZE))
      speeds = Array.from({ length: cols }, () => 0.18 + Math.random() * 0.32)
      refreshBright()
    }

    function draw() {
      ctx!.fillStyle = "rgba(10, 7, 12, 0.14)"
      ctx!.fillRect(0, 0, W, H)
      ctx!.font = `${FONT_SIZE}px "Courier New", monospace`

      for (let i = 0; i < cols; i++) {
        const y = drops[i] * FONT_SIZE
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        const isBright = brightSet.has(i)

        if (isBright) {
          ctx!.shadowBlur = 14; ctx!.shadowColor = "#ff4060"
          ctx!.fillStyle = "#ffccd3"
        } else {
          ctx!.shadowBlur = 8; ctx!.shadowColor = "#D7263D"
          ctx!.fillStyle = "rgba(255,255,255,0.9)"
        }
        ctx!.fillText(char, i * FONT_SIZE, y)

        const tc = CHARS[Math.floor(Math.random() * CHARS.length)]
        if (isBright) {
          ctx!.shadowBlur = 6; ctx!.shadowColor = "#D7263D"
          ctx!.fillStyle = "rgba(215,60,80,0.75)"
        } else {
          ctx!.shadowBlur = 3; ctx!.shadowColor = "#7a1020"
          ctx!.fillStyle = `rgba(${150 + Math.floor(Math.random() * 60)},${20 + Math.floor(Math.random() * 30)},${30 + Math.floor(Math.random() * 20)},0.6)`
        }
        ctx!.fillText(tc, i * FONT_SIZE, y - FONT_SIZE)

        drops[i] += speeds[i]
        if (drops[i] * FONT_SIZE > H && Math.random() > 0.977) {
          drops[i] = Math.random() * -30
        }
      }

      ctx!.shadowBlur = 0
      animId = requestAnimationFrame(draw)
    }

    init()
    const interval = setInterval(refreshBright, 2800)
    animId = requestAnimationFrame(draw)
    window.addEventListener("resize", init)

    return () => {
      cancelAnimationFrame(animId)
      clearInterval(interval)
      window.removeEventListener("resize", init)
    }
  }, [])

  return (
    <>
      {/* Matrix canvas — fixed behind everything */}
      <canvas
        ref={canvasRef}
        style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" }}
      />
      {/* Scanlines overlay */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
          background: "repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)",
        }}
      />
    </>
  )
}

export default function App() {
  return (
    <div style={{ background: "#0f0d10", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ✅ Matrix rain — une seule fois ici, actif sur toutes les sections */}
      <MatrixBackground />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

    </div>
  )
}
