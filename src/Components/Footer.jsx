export default function Footer() {
  return (
    <footer className="bg-[#D9E9F6] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <p className="text-gray-700 text-sm">
          © {new Date().getFullYear()} Youssef Hrouroudou. All rights reserved.
        </p>

        <div className="flex gap-4">
          <a
            href="#"
            className="text-[#0071BD] hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-[#0071BD] hover:underline"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-[#0071BD] hover:underline"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  )
}
