"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Code,
  Smartphone,
  Globe,
  Zap,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Sparkles,
  MousePointer,
  Rocket,
  ShoppingCart,
  Brain,
  Megaphone,
  Settings,
  Wrench,
  ExternalLink,
  Calendar,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const observerRef = useRef<IntersectionObserver | null>(null)

  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  const taglineWords = ["Build", "Scale", "Succeed"]

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    // Observe all sections
    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section)
      }
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  // Typing effect for tagline
  useEffect(() => {
    const currentWord = taglineWords[currentWordIndex]
    let timeoutId: NodeJS.Timeout

    if (isTyping) {
      // Typing animation
      if (displayedText.length < currentWord.length) {
        timeoutId = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1))
        }, 150) // Typing speed
      } else {
        // Wait before starting to delete
        timeoutId = setTimeout(() => {
          setIsTyping(false)
        }, 2000) // Display duration
      }
    } else {
      // Deleting animation
      if (displayedText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1))
        }, 100) // Deleting speed
      } else {
        // Move to next word
        setCurrentWordIndex((prev) => (prev + 1) % taglineWords.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeoutId)
  }, [displayedText, isTyping, currentWordIndex, taglineWords])

  // Counting animation hook - runs only once
  const useCountUp = (end: number, duration = 2000, shouldStart = false) => {
    const [count, setCount] = useState(0)
    const [hasAnimated, setHasAnimated] = useState(false)

    useEffect(() => {
      if (!shouldStart || hasAnimated) return

      let startTime: number
      let animationFrame: number

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)

        setCount(Math.floor(progress * end))

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        } else {
          // Mark as completed to prevent re-animation
          setHasAnimated(true)
        }
      }

      animationFrame = requestAnimationFrame(animate)

      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame)
        }
      }
    }, [end, duration, shouldStart, hasAnimated])

    return count
  }

  const services = [
    {
      icon: <Code className="w-8 h-8 text-white" />,
      title: "Website Development",
      description:
        "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Smartphone className="w-8 h-8 text-white" />,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that engage users and drive business growth across all devices.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Globe className="w-8 h-8 text-white" />,
      title: "UI/UX & Product Design",
      description:
        "User-centered design solutions that create intuitive and engaging experiences for your digital products.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Zap className="w-8 h-8 text-white" />,
      title: "Cloud & DevOps",
      description:
        "Scalable cloud infrastructure and DevOps solutions to streamline your development and deployment processes.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-white" />,
      title: "E-Commerce Development",
      description: "Complete e-commerce solutions with secure payment integration and inventory management systems.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Brain className="w-8 h-8 text-white" />,
      title: "AI & ML Services",
      description: "Intelligent automation and machine learning solutions to transform your business operations.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Megaphone className="w-8 h-8 text-white" />,
      title: "Digital Marketing",
      description: "Strategic digital marketing campaigns to boost your online presence and drive customer engagement.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Settings className="w-8 h-8 text-white" />,
      title: "Automation",
      description:
        "Process automation solutions to increase efficiency and reduce manual workload across your organization.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Wrench className="w-8 h-8 text-white" />,
      title: "Maintenance & Support",
      description: "Ongoing technical support and maintenance services to keep your systems running smoothly 24/7.",
      gradient: "from-orange-500 to-orange-600",
    },
  ]

  const industries = [
    {
      name: "Healthcare",
      description: "Digital health solutions, patient management systems, and telemedicine platforms.",
      icon: "🏥",
      color: "bg-blue-500",
    },
    {
      name: "E-Commerce",
      description: "Online stores, marketplace platforms, and digital payment solutions.",
      icon: "🛒",
      color: "bg-green-500",
    },
    {
      name: "Education",
      description: "Learning management systems, online courses, and educational mobile apps.",
      icon: "🎓",
      color: "bg-purple-500",
    },
    {
      name: "Finance",
      description: "Fintech solutions, banking apps, and secure financial management systems.",
      icon: "💰",
      color: "bg-yellow-500",
    },
    {
      name: "Real Estate",
      description: "Property management platforms, virtual tours, and real estate marketplaces.",
      icon: "🏢",
      color: "bg-indigo-500",
    },
    {
      name: "Manufacturing",
      description: "Industrial automation, supply chain management, and IoT solutions.",
      icon: "🏭",
      color: "bg-gray-500",
    },
    {
      name: "Retail",
      description: "Point-of-sale systems, inventory management, and customer engagement platforms.",
      icon: "🏪",
      color: "bg-pink-500",
    },
    {
      name: "Logistics",
      description: "Fleet management, tracking systems, and delivery optimization solutions.",
      icon: "🚚",
      color: "bg-teal-500",
    },
    {
      name: "Hospitality",
      description: "Hotel management systems, booking platforms, and guest experience solutions.",
      icon: "🏨",
      color: "bg-red-500",
    },
  ]

  const features = [
    { number: "100+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "24/7", label: "Support Available" },
    { number: "5★", label: "Average Rating" },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      content: "ByteSchema transformed our digital presence completely. Their expertise and dedication are unmatched.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "Michael Chen",
      role: "CTO, InnovateCorp",
      content: "Outstanding work quality and professional service. They delivered exactly what we envisioned.",
      rating: 5,
      avatar: "👨‍💻",
    },
    {
      name: "Emily Davis",
      role: "Founder, GrowthLab",
      content: "The team's creativity and technical skills helped us achieve our goals faster than expected.",
      rating: 5,
      avatar: "👩‍🚀",
    },
  ]

  const caseStudies = [
    {
      id: 1,
      title: "E-Commerce Platform Transformation for RetailMax",
      description:
        "How we helped RetailMax increase their online sales by 300% through a complete digital transformation, implementing modern e-commerce solutions and AI-powered recommendations.",
      image: "/placeholder.svg?height=300&width=400",
      projectType: {
        name: "E-Commerce Development",
        icon: <ShoppingCart className="w-5 h-5" />,
      },
      category: "E-Commerce",
      readTime: "8 min read",
    },
    {
      id: 2,
      title: "Healthcare App Development for MediCare Solutions",
      description:
        "Developing a comprehensive telemedicine platform that connects patients with healthcare providers, featuring real-time consultations and secure medical record management.",
      image: "/placeholder.svg?height=300&width=400",
      projectType: {
        name: "Custom Development",
        icon: <Code className="w-5 h-5" />,
      },
      category: "Healthcare",
      readTime: "6 min read",
    },
    {
      id: 3,
      title: "AI-Powered Analytics Dashboard for FinTech Startup",
      description:
        "Creating an intelligent financial analytics platform that helps users make data-driven investment decisions through machine learning algorithms and predictive modeling.",
      image: "/placeholder.svg?height=300&width=400",
      projectType: {
        name: "UI/UX Design",
        icon: <Globe className="w-5 h-5" />,
      },
      category: "FinTech",
      readTime: "10 min read",
    },
  ]

  // Stats Card Component with counting animation
  const StatsCard = ({
    number,
    suffix = "",
    label,
    color,
    shouldStart,
  }: {
    number: number
    suffix?: string
    label: string
    color: string
    shouldStart: boolean
  }) => {
    const count = useCountUp(number, 2000, shouldStart)

    return (
      <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
        <div className={`text-2xl font-bold ${color} mb-1 group-hover:scale-110 transition-transform duration-300`}>
          {count}
          {suffix}
        </div>
        <div className="text-sm text-slate-600">{label}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Custom Cursor */}
      <div
        className="fixed w-6 h-6 bg-orange-500/30 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: `scale(${mousePosition.x > 0 ? 1 : 0})`,
        }}
      />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
          style={{ width: `${(scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` }}
        />
      </div>

      {/* Enhanced Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg border-b border-gray-200/50 z-50 transition-all duration-300 shadow-lg shadow-gray-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Enhanced Logo Section */}
            <div className="flex-shrink-0 group">
              <div className="relative">
                <Image
                  src="/byteschema-logo.png"
                  alt="ByteSchema"
                  width={180}
                  height={40}
                  className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Enhanced Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-1">
                <a
                  href="#home"
                  className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 group rounded-lg hover:bg-orange-50"
                >
                  <span className="relative z-10 font-medium">Home</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>

                {/* Enhanced Services Mega Menu */}
                <div className="relative group">
                  <a
                    href="#services"
                    className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 flex items-center rounded-lg hover:bg-orange-50 group/btn"
                  >
                    <span className="relative z-10 font-medium mr-1">Services</span>
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </a>

                  {/* Keep existing mega menu dropdown content */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out">
                    {/* Arrow */}
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45"></div>

                    {/* Mega Menu Content */}
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 w-[900px] relative">
                      {/* Column 1 - Development Services */}
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Code className="w-5 h-5 text-orange-500 mr-2" />
                            Development
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Code className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Website Development
                                </h4>
                                <p className="text-xs text-slate-600">Custom web applications</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Smartphone className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Mobile App Development
                                </h4>
                                <p className="text-xs text-slate-600">Native & cross-platform apps</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Globe className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  UI/UX & Product Design
                                </h4>
                                <p className="text-xs text-slate-600">User-centered design</p>
                              </div>
                            </a>
                          </div>
                        </div>

                        {/* Column 2 - Technology & Infrastructure */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Zap className="w-5 h-5 text-orange-500 mr-2" />
                            Technology
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Zap className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Cloud & DevOps
                                </h4>
                                <p className="text-xs text-slate-600">Scalable infrastructure</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <ShoppingCart className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  E-Commerce Development
                                </h4>
                                <p className="text-xs text-slate-600">Complete online stores</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Brain className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  AI & ML Services
                                </h4>
                                <p className="text-xs text-slate-600">Intelligent automation</p>
                              </div>
                            </a>
                          </div>
                        </div>

                        {/* Column 3 - Marketing & Support */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Sparkles className="w-5 h-5 text-orange-500 mr-2" />
                            Marketing & Support
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Megaphone className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Digital Marketing
                                </h4>
                                <p className="text-xs text-slate-600">Strategic campaigns</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Settings className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Automation
                                </h4>
                                <p className="text-xs text-slate-600">Process optimization</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <Wrench className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Maintenance & Support
                                </h4>
                                <p className="text-xs text-slate-600">24/7 technical support</p>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Bottom CTA */}
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-slate-900">Need a custom solution?</h4>
                            <p className="text-sm text-slate-600">Let's discuss your specific requirements</p>
                          </div>
                          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                            Get Quote
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Industries Mega Menu */}
                <div className="relative group">
                  <a
                    href="#industries"
                    className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 flex items-center rounded-lg hover:bg-orange-50 group/btn"
                  >
                    <span className="relative z-10 font-medium mr-1">Industries</span>
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </a>

                  {/* Industries mega menu dropdown content */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out">
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 w-[900px] relative">
                      {/* Arrow */}
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-100 rotate-45"></div>

                      {/* Industries Mega Menu Content */}
                      <div className="grid grid-cols-3 gap-6">
                        {/* Column 1 - Primary Industries */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Globe className="w-5 h-5 text-orange-500 mr-2" />
                            Primary Industries
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Healthcare
                                </h4>
                                <p className="text-xs text-slate-600">Digital health solutions & telemedicine</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <ShoppingCart className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  E-Commerce
                                </h4>
                                <p className="text-xs text-slate-600">Online stores & marketplace platforms</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Education
                                </h4>
                                <p className="text-xs text-slate-600">Learning management & online courses</p>
                              </div>
                            </a>
                          </div>
                        </div>

                        {/* Column 2 - Business & Finance */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Sparkles className="w-5 h-5 text-orange-500 mr-2" />
                            Business & Finance
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Finance
                                </h4>
                                <p className="text-xs text-slate-600">Fintech solutions & banking apps</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Real Estate
                                </h4>
                                <p className="text-xs text-slate-600">Property management & virtual tours</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 10V3L4 14h7v7l9-11h-7z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Retail
                                </h4>
                                <p className="text-xs text-slate-600">POS systems & inventory management</p>
                              </div>
                            </a>
                          </div>
                        </div>

                        {/* Column 3 - Industrial & Services */}
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                            <Settings className="w-5 h-5 text-orange-500 mr-2" />
                            Industrial & Services
                          </h3>
                          <div className="space-y-3">
                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 013.138-3.138z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Manufacturing
                                </h4>
                                <p className="text-xs text-slate-600">Industrial automation & IoT solutions</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Logistics
                                </h4>
                                <p className="text-xs text-slate-600">Fleet management & tracking systems</p>
                              </div>
                            </a>

                            <a
                              href="#"
                              className="group/item flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                                  />
                                </svg>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 group-hover/item:text-orange-600 transition-colors duration-300">
                                  Hospitality
                                </h4>
                                <p className="text-xs text-slate-600">Hotel management & booking platforms</p>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Bottom CTA */}
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-slate-900">Industry-specific solution needed?</h4>
                            <p className="text-sm text-slate-600">
                              We tailor our services to your industry requirements
                            </p>
                          </div>
                          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                            Explore Solutions
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href="#about"
                  className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 group rounded-lg hover:bg-orange-50"
                >
                  <span className="relative z-10 font-medium">About</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>

                <a
                  href="#contact"
                  className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 group rounded-lg hover:bg-orange-50"
                >
                  <span className="relative z-10 font-medium">Contact</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>

                 <a
                  href="#about"
                  className="relative px-4 py-2 text-slate-700 hover:text-orange-500 transition-all duration-300 group rounded-lg hover:bg-orange-50"
                >
                  <span className="relative z-10 font-medium">Case Study</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              </div>
            </div>

            {/* Enhanced CTA Button */}
            <div className="hidden md:block">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition-all duration-500"></div>
                <Button className="relative bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0">
                  <span className="flex items-center">
                    Get Started
                    <div className="ml-2 p-1 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                      <Rocket className="w-4 h-4" />
                    </div>
                  </span>
                </Button>
              </div>
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative p-2 text-slate-700 hover:text-orange-500 transition-colors duration-200 rounded-lg hover:bg-orange-50"
              >
                <div className="relative">{isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</div>
              </button>
            </div>
          </div>
        </div>

        {/* Keep existing mobile navigation content */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50 animate-slideDown shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="#home"
                className="block px-3 py-2 text-slate-700 hover:text-orange-500 transition-colors duration-200"
              >
                Home
              </a>

              {/* Mobile Services Submenu */}
              <div className="px-3 py-2">
                <div className="text-slate-700 font-medium mb-2">Services</div>
                <div className="pl-4 space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Website Development
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Mobile App Development
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    UI/UX & Product Design
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Cloud & DevOps
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    E-Commerce Development
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    AI & ML Services
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Digital Marketing
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Automation
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Maintenance & Support
                  </a>
                </div>
              </div>

              {/* Mobile Industries Submenu */}
              <div className="px-3 py-2">
                <div className="text-slate-700 font-medium mb-2">Industries</div>
                <div className="pl-4 space-y-2">
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Healthcare
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    E-Commerce
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Education
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Finance
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Real Estate
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Manufacturing
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Retail
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Logistics
                  </a>
                  <a
                    href="#"
                    className="block text-sm text-slate-600 hover:text-orange-500 transition-colors duration-200"
                  >
                    Hospitality
                  </a>
                </div>
              </div>

              <a
                href="#about"
                className="block px-3 py-2 text-slate-700 hover:text-orange-500 transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-slate-700 hover:text-orange-500 transition-colors duration-200"
              >
                Contact
              </a>
              <div className="px-3 py-2">
                <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-animate
      >
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-orange-50">
          {/* Interactive Particles */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${4 + Math.random() * 6}s`,
                }}
              >
                <Sparkles className="w-2 h-2 text-orange-500/20" />
              </div>
            ))}
          </div>

          {/* Parallax Shapes */}
          <div
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.1}deg)` }}
          />
          <div
            className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse"
            style={{ transform: `translateY(${scrollY * -0.15}px) rotate(${scrollY * -0.1}deg)` }}
          />
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-full blur-2xl animate-pulse"
            style={{
              transform: `translate(-50%, -50%) translateY(${scrollY * 0.05}px) scale(${1 + scrollY * 0.0001})`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${visibleSections.has("home") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
          >
            <div className="relative">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-slate-900 leading-tight">
                <span className="inline-block animate-slideInLeft">We Help You</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 animate-gradient-x inline-block animate-scaleIn relative">
                  {displayedText}
                  <span className="animate-pulse text-orange-500">|</span>
                </span>
              </h1>

              {/* Floating Icons */}
              <div className="absolute -top-10 -left-10 animate-bounce" style={{ animationDelay: "0.5s" }}>
                <Code className="w-8 h-8 text-orange-500/60" />
              </div>
              <div className="absolute -top-5 -right-10 animate-bounce" style={{ animationDelay: "1s" }}>
                <Smartphone className="w-6 h-6 text-blue-500/60" />
              </div>
              <div className="absolute -bottom-5 left-5 animate-bounce" style={{ animationDelay: "1.5s" }}>
                <Globe className="w-7 h-7 text-purple-500/60" />
              </div>
            </div>

            <p
              className="text-xl sm:text-2xl md:text-3xl text-slate-600 max-w-4xl mx-auto leading-relaxed animate-fadeIn"
              style={{ animationDelay: "0.8s" }}
            >
              We transform ideas into powerful digital solutions that drive growth and innovation for businesses
              worldwide.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fadeInUp"
              style={{ animationDelay: "1.2s" }}
            >
              <Button
                size="lg"
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
              >
                <span className="mr-2">Start Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="group border-2 border-slate-300 text-slate-700 hover:border-orange-500 hover:text-orange-600 px-8 py-4 text-lg font-semibold transition-all duration-500 bg-transparent hover:bg-orange-50 transform hover:scale-105"
              >
                <MousePointer className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                View Our Work
              </Button>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center space-y-2">
            <ChevronDown className="w-6 h-6 text-slate-400 animate-pulse" />
            <div className="w-0.5 h-8 bg-gradient-to-b from-slate-400 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden"
        data-animate
      >
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-pink-500/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div
              className={`space-y-8 transition-all duration-1000 ${visibleSections.has("about") ? "animate-slideInLeft opacity-100" : "opacity-0 -translate-x-10"}`}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold">
                  <Sparkles className="w-4 h-4 mr-2" />
                  About ByteSchema
                </div>

                <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
                  Transforming Ideas Into{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                    Digital Reality
                  </span>
                </h2>

                <p className="text-xl text-slate-600 leading-relaxed">
                  We are a passionate team of digital innovators, designers, and developers who believe in the power of
                  technology to transform businesses and create meaningful experiences.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Innovation First</h3>
                    <p className="text-slate-600">
                      We stay ahead of the curve with cutting-edge technologies and creative solutions that drive real
                      results.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Global Reach</h3>
                    <p className="text-slate-600">
                      From startups to enterprises, we've helped businesses worldwide achieve their digital
                      transformation goals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Expert Team</h3>
                    <p className="text-slate-600">
                      Our diverse team of specialists brings years of experience and expertise to every project we
                      undertake.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <span className="mr-2">Learn More About Us</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="group border-2 border-slate-300 text-slate-700 hover:border-orange-500 hover:text-orange-600 px-8 py-4 font-semibold transition-all duration-300 bg-transparent hover:bg-orange-50"
                >
                  <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  Schedule a Call
                </Button>
              </div>
            </div>

            {/* Right Video Section */}
            <div
              className={`relative transition-all duration-1000 ${visibleSections.has("about") ? "animate-slideInRight opacity-100" : "opacity-0 translate-x-10"}`}
            >
              <div className="relative group">
                {/* Video Container */}
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                  {/* Gradient Border */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>

                  {/* Video Placeholder */}
                  <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    {/* Thumbnail Image Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-purple-500/20"></div>

                    {/* Play Button */}
                    <div className="relative z-10 group/play cursor-pointer">
                      <div className="absolute -inset-4 bg-white/10 rounded-full blur-xl group-hover/play:bg-white/20 transition-all duration-300"></div>
                      <div className="relative w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover/play:bg-white group-hover/play:scale-110 transition-all duration-300 shadow-lg">
                        <div className="w-0 h-0 border-l-[12px] border-l-orange-500 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>

                    {/* Video Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h3 className="text-white text-xl font-semibold mb-2">See ByteSchema in Action</h3>
                      <p className="text-gray-300 text-sm">
                        Discover how we transform ideas into digital success stories
                      </p>
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-white text-sm font-medium">2:30</span>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse"></div>
              </div>

              {/* Enhanced Stats Cards - 2x2 Grid */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <StatsCard
                  number={5}
                  suffix="+"
                  label="Years Experience"
                  color="text-orange-600"
                  shouldStart={visibleSections.has("about")}
                />
                <StatsCard
                  number={100}
                  suffix="%"
                  label="Client Satisfaction"
                  color="text-blue-600"
                  shouldStart={visibleSections.has("about")}
                />
                <StatsCard
                  number={150}
                  suffix="+"
                  label="Projects Delivered"
                  color="text-green-600"
                  shouldStart={visibleSections.has("about")}
                />
                <StatsCard
                  number={24}
                  suffix="/7"
                  label="Support Available"
                  color="text-purple-600"
                  shouldStart={visibleSections.has("about")}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white relative overflow-hidden" data-animate>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has("services") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Services
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We offer comprehensive digital solutions tailored to meet your unique business needs and objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 border-0 bg-gradient-to-br from-white to-gray-50 hover:from-orange-50 hover:to-white overflow-hidden ${
                  visibleSections.has("services") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center relative">
                  <div
                    className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                  />

                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} text-white rounded-2xl mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-20 bg-white relative overflow-hidden" data-animate>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/5 rounded-full animate-pulse" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500/5 rounded-full animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has("industries") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
          >
            <div className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6 uppercase tracking-wide">
              Industries
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Industries We{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Serve
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We have extensive experience working across diverse industries, delivering tailored solutions that address
              specific sector challenges and requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* First Row */}
            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Healthcare
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Digital health solutions, patient management systems, and telemedicine platforms for modern
                  healthcare.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4l1-12z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  E-Commerce
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Online stores, marketplace platforms, and digital payment solutions for seamless shopping experiences.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Education
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Learning management systems, online courses, and educational mobile apps for enhanced learning.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Finance
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Fintech solutions, banking apps, and secure financial management systems for digital banking.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Second Row */}
            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.4s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Real Estate
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Property management platforms, virtual tours, and real estate marketplaces for modern property
                  solutions.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.5s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Manufacturing
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Industrial automation, supply chain management, and IoT solutions for smart manufacturing processes.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.6s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Retail
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Point-of-sale systems, inventory management, and customer engagement platforms for retail excellence.
                </p>
              </div>
            </div>

            <div
              className={`group text-center transition-all duration-700 ${
                visibleSections.has("industries") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
              }`}
              style={{ animationDelay: "0.7s" }}
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-colors duration-300">
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  Hospitality
                </h3>
                <p className="text-slate-600 leading-relaxed text-center group-hover:text-slate-700 transition-colors duration-300">
                  Hotel management systems, booking platforms, and guest experience solutions for hospitality
                  excellence.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`text-center mt-12 transition-all duration-1000 ${visibleSections.has("industries") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
            style={{ animationDelay: "1.2s" }}
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
            >
              <Link href="/contact" className="flex items-center">
                <span className="mr-2">Book a free consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 bg-white relative overflow-hidden" data-animate>
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-pink-500/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl animate-pulse" />
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has("case-studies") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
          >
            <div className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6 uppercase tracking-wide">
              Case Studies
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Customer{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Success Stories
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover how we've helped businesses transform their digital presence and achieve remarkable results
              through our innovative solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className={`group hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 border-0 bg-white overflow-hidden relative ${
                  visibleSections.has("case-studies") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                      {study.category}
                    </span>
                  </div>

                  {/* Read Time Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium rounded-full">
                      <Calendar className="w-3 h-3 mr-1" />
                      {study.readTime}
                    </span>
                  </div>

                  {/* Hover Overlay with Link */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Button className="bg-white text-orange-600 hover:bg-orange-50 font-semibold shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <span className="mr-2">Read Case Study</span>
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <CardContent className="p-8 relative">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                    {study.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {study.description}
                  </p>

                  {/* Project Type */}
                  <div className="flex items-center mt-4 space-x-2">
                    {study.projectType.icon}
                    <span className="text-sm font-medium text-slate-700">{study.projectType.name}</span>
                  </div>
                </CardContent>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none" />
              </Card>
            ))}
          </div>

          {/* View All Button */}
          <div
            className={`text-center mt-12 transition-all duration-1000 ${visibleSections.has("case-studies") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
            style={{ animationDelay: "0.8s" }}
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
            >
              <span className="mr-2">View All Case Studies</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white relative overflow-hidden" data-animate>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-24 h-24 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-full animate-pulse" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${visibleSections.has("contact") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Let's{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Connect
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Ready to start your next project? Get in touch with us and let's create something amazing together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div
              className={`space-y-8 transition-all duration-1000 ${visibleSections.has("contact") ? "animate-slideInLeft opacity-100" : "opacity-0 -translate-x-10"}`}
            >
              <div className="flex items-center space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                    Phone
                  </h3>
                  <a
                    href="tel:7756869224"
                    className="text-slate-600 hover:text-orange-500 transition-colors duration-200 text-lg"
                  >
                    +91 77568 69224
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@byteschema.com"
                    className="text-slate-600 hover:text-orange-500 transition-colors duration-200 text-lg"
                  >
                    hello@byteschema.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                    Location
                  </h3>
                  <p className="text-slate-600 text-lg">Available Worldwide</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <Card
              className={`bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-2xl overflow-hidden relative group transition-all duration-1000 ${visibleSections.has("contact") ? "animate-slideInRight opacity-100" : "opacity-0 translate-x-10"}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent group-hover:from-orange-300/30 transition-all duration-500" />
              <CardContent className="p-8 relative z-10">
                <h3 className="text-2xl font-bold mb-4 group-hover:scale-105 transition-transform duration-300">
                  Ready to Get Started?
                </h3>
                <p className="text-orange-100 mb-6 leading-relaxed group-hover:text-white transition-colors duration-300">
                  Let's discuss your project and see how we can help bring your vision to life with our expertise and
                  creativity.
                </p>
                <Button
                  size="lg"
                  className="w-full bg-white text-orange-600 hover:bg-gray-100 font-semibold py-3 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-2xl group"
                >
                  <span className="mr-2">Start Your Project Today</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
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
                  <Image
                    src="/byteschema-logo.png"
                    alt="ByteSchema"
                    width={200}
                    height={50}
                    className="h-12 w-auto brightness-0 invert group-hover:scale-105 transition-all duration-300 filter drop-shadow-lg"
                  />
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
                    <a
                      href="#home"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Home</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">About</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#case-studies"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Case Studies</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Contact Us</span>
                    </a>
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
                    <a
                      href="#"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        Web Development
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Mobile Apps</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">UI/UX Design</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        Digital Marketing
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="group flex items-center text-gray-300 hover:text-orange-400 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-orange-500/50 rounded-full mr-3 group-hover:bg-orange-400 group-hover:scale-125 transition-all duration-300" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        AI & ML Services
                      </span>
                    </a>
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
    </div>
  )
}
