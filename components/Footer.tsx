import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          >
            <div className="w-1 h-1 bg-orange-500/30 rounded-full" />
          </div>
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="pt-16 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="group">
                <Link href="/home">
                  <Image
                    src="/byteschema-white-logo.png"
                    alt="ByteSchema"
                    width={200}
                    height={50}
                    className="h-12 w-auto group-hover:scale-105 transition-all duration-300 filter drop-shadow-lg"
                  />
                </Link>
              </div>

              <p className="text-gray-300 leading-relaxed text-lg">
                Transforming ideas into powerful digital solutions. We create exceptional experiences that drive
                business growth and innovation.
              </p>

              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="group relative w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center hover:from-orange-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-orange-500/25"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>

                <a
                  href="#"
                  className="group relative w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center hover:from-orange-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-orange-500/25"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>

                <a
                  href="#"
                  className="group relative w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center hover:from-orange-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-orange-500/25"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white relative">
                Quick Links
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/home"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Home</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home#about"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">About</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home#case-studies"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Case Studies</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home#contact"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Contact Us</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white relative">
                Services
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/website-development"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Web Development</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-detail"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Mobile Apps</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-detail"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">UI/UX Design</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-detail"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      Digital Marketing
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-detail"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      AI & ML Services
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industries */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white relative">
                Industries
                <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Healthcare</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">E-Commerce</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Finance</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Education</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                  >
                    <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Real Estate</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-slate-700/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-center md:text-left">&copy; 2024 ByteSchema. All rights reserved.</p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                  Cookie Policy
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-gray-400">
              <span>Made with</span>
              <div className="w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse" />
              <span>by ByteSchema Team</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
