"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsServicesOpen(false)
    setIsIndustriesOpen(false)
  }

  const isActive = (path: string) => {
    if (path === "/home") {
      return pathname === "/" || pathname === "/home"
    }
    return pathname === path
  }

  const services = [
    { name: "Website Development", href: "/website-development" },
    { name: "Mobile App Development", href: "/service-detail" },
    { name: "UI/UX Design", href: "/service-detail" },
    { name: "Digital Marketing", href: "/service-detail" },
    { name: "AI & ML Services", href: "/service-detail" },
    { name: "Cloud Solutions", href: "/service-detail" },
  ]

  const industries = [
    { name: "Healthcare", href: "/service-detail" },
    { name: "E-Commerce", href: "/service-detail" },
    { name: "Finance", href: "/service-detail" },
    { name: "Education", href: "/service-detail" },
    { name: "Real Estate", href: "/service-detail" },
    { name: "Technology", href: "/service-detail" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 group">
            <Link href="/home" className="flex items-center">
              <Image
                src="/byteschema-new-logo.png"
                alt="ByteSchema"
                width={180}
                height={45}
                className="h-10 w-auto group-hover:scale-105 transition-all duration-300"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              href="/home"
              className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 group ${
                isActive("/home")
                  ? "text-orange-600"
                  : isScrolled
                    ? "text-gray-700 hover:text-orange-600"
                    : "text-white hover:text-orange-400"
              }`}
            >
              Home
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transform origin-left transition-transform duration-300 ${
                  isActive("/home") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            <Link
              href="/about-us"
              className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 group ${
                isActive("/about-us")
                  ? "text-orange-600"
                  : isScrolled
                    ? "text-gray-700 hover:text-orange-600"
                    : "text-white hover:text-orange-400"
              }`}
            >
              About Us
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transform origin-left transition-transform duration-300 ${
                  isActive("/about-us") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`flex items-center px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  isScrolled ? "text-gray-700 hover:text-orange-600" : "text-white hover:text-orange-400"
                }`}
              >
                Services
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Services Dropdown Menu */}
              <div
                className={`absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 transition-all duration-300 transform ${
                  isServicesOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
                }`}
              >
                {services.map((service, index) => (
                  <Link
                    key={index}
                    href={service.href}
                    className="block px-4 py-3 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
                    onClick={closeMenu}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setIsIndustriesOpen(true)}
              onMouseLeave={() => setIsIndustriesOpen(false)}
            >
              <button
                className={`flex items-center px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  isScrolled ? "text-gray-700 hover:text-orange-600" : "text-white hover:text-orange-400"
                }`}
              >
                Industries
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform duration-300 ${isIndustriesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Industries Dropdown Menu */}
              <div
                className={`absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 transition-all duration-300 transform ${
                  isIndustriesOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
                }`}
              >
                {industries.map((industry, index) => (
                  <Link
                    key={index}
                    href={industry.href}
                    className="block px-4 py-3 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
                    onClick={closeMenu}
                  >
                    {industry.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/case-study/retailmax-transformation"
              className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 group ${
                pathname.startsWith("/case-study")
                  ? "text-orange-600"
                  : isScrolled
                    ? "text-gray-700 hover:text-orange-600"
                    : "text-white hover:text-orange-400"
              }`}
            >
              Case Studies
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transform origin-left transition-transform duration-300 ${
                  pathname.startsWith("/case-study") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            <Link
              href="/contact"
              className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 group ${
                isActive("/contact")
                  ? "text-orange-600"
                  : isScrolled
                    ? "text-gray-700 hover:text-orange-600"
                    : "text-white hover:text-orange-400"
              }`}
            >
              Contact
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transform origin-left transition-transform duration-300 ${
                  isActive("/contact") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="relative px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-full hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/25 overflow-hidden group"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isScrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible overflow-hidden"
          }`}
        >
          <div className="py-4 space-y-2 bg-white/95 backdrop-blur-md rounded-xl mt-2 shadow-xl border border-gray-100">
            <Link
              href="/home"
              className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive("/home")
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              }`}
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              href="/about-us"
              className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive("/about-us")
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              }`}
              onClick={closeMenu}
            >
              About Us
            </Link>

            {/* Mobile Services */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-1">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      href={service.href}
                      className="block px-4 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
                      onClick={closeMenu}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Industries */}
            <div>
              <button
                onClick={() => setIsIndustriesOpen(!isIndustriesOpen)}
                className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
              >
                Industries
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${isIndustriesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isIndustriesOpen && (
                <div className="pl-4 space-y-1">
                  {industries.map((industry, index) => (
                    <Link
                      key={index}
                      href={industry.href}
                      className="block px-4 py-2 text-sm text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
                      onClick={closeMenu}
                    >
                      {industry.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/case-study/retailmax-transformation"
              className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${
                pathname.startsWith("/case-study")
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              }`}
              onClick={closeMenu}
            >
              Case Studies
            </Link>

            <Link
              href="/contact"
              className={`block px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive("/contact")
                  ? "text-orange-600 bg-orange-50"
                  : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
              }`}
              onClick={closeMenu}
            >
              Contact
            </Link>

            <div className="px-4 pt-2">
              <Link
                href="/contact"
                className="block w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-full hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-center"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
