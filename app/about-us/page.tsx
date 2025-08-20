"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowRight,
  Users,
  Target,
  Eye,
  Heart,
  Zap,
  Shield,
  Clock,
  Award,
  Globe,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  TrendingUp,
  Brain,
} from "lucide-react"

export default function AboutUsPage() {
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState("mission")
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)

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
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  // Counting animation hook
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

  // Stats Card Component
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
      <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group text-center">
        <div className={`text-3xl font-bold ${color} mb-2 group-hover:scale-110 transition-transform duration-300`}>
          {count}
          {suffix}
        </div>
        <div className="text-sm text-slate-600">{label}</div>
      </div>
    )
  }

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "CEO & Founder",
      image: "/placeholder.svg?height=300&width=300&text=Alex+Johnson",
      bio: "Visionary leader with 10+ years in tech innovation and digital transformation.",
      skills: ["Strategy", "Leadership", "Innovation"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      image: "/placeholder.svg?height=300&width=300&text=Sarah+Chen",
      bio: "Technical architect specializing in scalable systems and emerging technologies.",
      skills: ["Architecture", "Cloud", "AI/ML"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Design",
      image: "/placeholder.svg?height=300&width=300&text=Michael+Rodriguez",
      bio: "Creative director passionate about user-centered design and digital experiences.",
      skills: ["UI/UX", "Branding", "Product Design"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "Emily Davis",
      role: "Lead Developer",
      image: "/placeholder.svg?height=300&width=300&text=Emily+Davis",
      bio: "Full-stack developer with expertise in modern web technologies and mobile apps.",
      skills: ["React", "Node.js", "Mobile Dev"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "David Kim",
      role: "DevOps Engineer",
      image: "/placeholder.svg?height=300&width=300&text=David+Kim",
      bio: "Infrastructure specialist focused on automation, security, and scalable deployments.",
      skills: ["AWS", "Docker", "Kubernetes"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
    {
      name: "Lisa Thompson",
      role: "Project Manager",
      image: "/placeholder.svg?height=300&width=300&text=Lisa+Thompson",
      bio: "Agile expert ensuring smooth project delivery and client satisfaction.",
      skills: ["Agile", "Scrum", "Client Relations"],
      social: {
        linkedin: "#",
        twitter: "#",
        github: "#",
      },
    },
  ]

  const timeline = [
    {
      year: "2019",
      title: "Company Founded",
      description: "ByteSchema was established with a vision to transform digital experiences.",
      icon: <Sparkles className="w-6 h-6" />,
    },
    {
      year: "2020",
      title: "First Major Client",
      description: "Secured our first enterprise client and delivered a successful e-commerce platform.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      year: "2021",
      title: "Team Expansion",
      description: "Grew our team to 15+ specialists across development, design, and strategy.",
      icon: <Users className="w-6 h-6" />,
    },
    {
      year: "2022",
      title: "50+ Projects Milestone",
      description: "Reached 50 successful project deliveries across various industries.",
      icon: <Award className="w-6 h-6" />,
    },
    {
      year: "2023",
      title: "AI Integration",
      description: "Launched AI and machine learning services to enhance our solution offerings.",
      icon: <Brain className="w-6 h-6" />,
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanded operations globally with clients across 15+ countries.",
      icon: <Globe className="w-6 h-6" />,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* <Header currentPage="about" /> -- now global */}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-animate id="hero">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-orange-50">
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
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
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${
              visibleSections.has("hero") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6">
              <Users className="w-4 h-4 mr-2" />
              About ByteSchema
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-slate-900 leading-tight">
              <span className="inline-block">We Are</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Digital Innovators
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Passionate about transforming ideas into powerful digital solutions that drive growth, innovation, and
              success for businesses worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
              >
                <span className="mr-2">Join Our Team</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="group border-2 border-slate-300 text-slate-700 hover:border-orange-500 hover:text-orange-600 px-8 py-4 text-lg font-semibold transition-all duration-500 bg-transparent hover:bg-orange-50 transform hover:scale-105"
              >
                <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white" data-animate id="stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatsCard
              number={150}
              suffix="+"
              label="Projects Completed"
              color="text-orange-600"
              shouldStart={visibleSections.has("stats")}
            />
            <StatsCard
              number={50}
              suffix="+"
              label="Happy Clients"
              color="text-blue-600"
              shouldStart={visibleSections.has("stats")}
            />
            <StatsCard
              number={5}
              suffix="+"
              label="Years Experience"
              color="text-green-600"
              shouldStart={visibleSections.has("stats")}
            />
            <StatsCard
              number={98}
              suffix="%"
              label="Client Satisfaction"
              color="text-purple-600"
              shouldStart={visibleSections.has("stats")}
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white" data-animate id="mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.has("mission") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Foundation
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Built on strong values and a clear vision for the future of digital innovation.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100">
              <div className="flex space-x-2">
                {[
                  { id: "mission", label: "Mission", icon: <Target className="w-5 h-5" /> },
                  { id: "vision", label: "Vision", icon: <Eye className="w-5 h-5" /> },
                  { id: "values", label: "Values", icon: <Heart className="w-5 h-5" /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg"
                        : "text-slate-600 hover:text-orange-600 hover:bg-orange-50"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === "mission" && (
              <Card className="bg-white border-0 shadow-xl animate-fadeIn">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <Target className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    To empower businesses with innovative digital solutions that drive growth, enhance user experiences,
                    and create lasting value. We believe in the transformative power of technology and are committed to
                    delivering excellence in every project we undertake.
                  </p>
                </CardContent>
              </Card>
            )}

            {activeTab === "vision" && (
              <Card className="bg-white border-0 shadow-xl animate-fadeIn">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <Eye className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    To be the leading digital innovation partner, recognized globally for our expertise, creativity, and
                    commitment to client success. We envision a future where technology seamlessly integrates with
                    business objectives to create extraordinary digital experiences.
                  </p>
                </CardContent>
              </Card>
            )}

            {activeTab === "values" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
                {[
                  {
                    title: "Innovation First",
                    description: "We embrace cutting-edge technologies and creative solutions.",
                    icon: <Zap className="w-8 h-8" />,
                    color: "from-orange-500 to-orange-600",
                  },
                  {
                    title: "Client Success",
                    description: "Your success is our success. We're committed to delivering results.",
                    icon: <TrendingUp className="w-8 h-8" />,
                    color: "from-green-500 to-green-600",
                  },
                  {
                    title: "Quality Excellence",
                    description: "We maintain the highest standards in everything we create.",
                    icon: <Award className="w-8 h-8" />,
                    color: "from-blue-500 to-blue-600",
                  },
                  {
                    title: "Transparency",
                    description: "Open communication and honest partnerships drive our relationships.",
                    icon: <Shield className="w-8 h-8" />,
                    color: "from-purple-500 to-purple-600",
                  },
                ].map((value, index) => (
                  <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-8">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${value.color} text-white rounded-xl flex items-center justify-center mb-6`}
                      >
                        {value.icon}
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white" data-animate id="team">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.has("team") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Meet Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Expert Team
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Talented professionals passionate about creating exceptional digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 border-0 bg-white overflow-hidden ${
                  visibleSections.has("team") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Social Media Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="flex space-x-4">
                      <a
                        href={member.social.linkedin}
                        className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 hover:text-orange-600 hover:bg-white transition-all duration-300 transform hover:scale-110"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={member.social.twitter}
                        className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 hover:text-orange-600 hover:bg-white transition-all duration-300 transform hover:scale-110"
                      >
                        <Twitter className="w-5 h-5" />
                      </a>
                      <a
                        href={member.social.github}
                        className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 hover:text-orange-600 hover:bg-white transition-all duration-300 transform hover:scale-110"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>

                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-orange-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-slate-600 leading-relaxed mb-6">{member.bio}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-orange-100 text-orange-600 text-sm font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white" data-animate id="timeline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.has("timeline") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Journey
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From startup to industry leader - here's how we've grown and evolved over the years.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-orange-600 rounded-full"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  } transition-all duration-1000 ${
                    visibleSections.has("timeline") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center shadow-lg z-10">
                    {item.icon}
                  </div>

                  {/* Content Card */}
                  <Card
                    className={`w-5/12 ${
                      index % 2 === 0 ? "mr-auto" : "ml-auto"
                    } bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        <span className="text-2xl font-bold text-orange-600 mr-4">{item.year}</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-orange-500 to-transparent"></div>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden" data-animate id="why-choose">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.has("why-choose") ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                ByteSchema?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We combine technical expertise with creative innovation to deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Fast Delivery",
                description: "Quick turnaround times without compromising on quality.",
                icon: <Clock className="w-8 h-8" />,
              },
              {
                title: "Secure & Reliable",
                description: "Enterprise-grade security and 99.9% uptime guarantee.",
                icon: <Shield className="w-8 h-8" />,
              },
              {
                title: "Scalable Solutions",
                description: "Built to grow with your business needs and requirements.",
                icon: <TrendingUp className="w-8 h-8" />,
              },
              {
                title: "Expert Team",
                description: "Skilled professionals with years of industry experience.",
                icon: <Users className="w-8 h-8" />,
              },
              {
                title: "24/7 Support",
                description: "Round-the-clock technical support and maintenance.",
                icon: <Phone className="w-8 h-8" />,
              },
              {
                title: "Proven Results",
                description: "Track record of successful projects and satisfied clients.",
                icon: <Award className="w-8 h-8" />,
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className={`bg-slate-800 border-slate-700 hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 ${
                  visibleSections.has("why-choose") ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-10"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center mx-auto mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-white" data-animate id="contact-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <div
              className={`space-y-8 transition-all duration-1000 ${
                visibleSections.has("contact-cta") ? "animate-slideInLeft opacity-100" : "opacity-0 -translate-x-10"
              }`}
            >
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                  Ready to{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                    Get Started?
                  </span>
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  Let's discuss your project and see how we can help bring your vision to life with our expertise and
                  creativity.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Phone</h3>
                    <a
                      href="tel:7756869224"
                      className="text-slate-600 hover:text-orange-500 transition-colors duration-200"
                    >
                      +91 77568 69224
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Email</h3>
                    <a
                      href="mailto:hello@byteschema.com"
                      className="text-slate-600 hover:text-orange-500 transition-colors duration-200"
                    >
                      hello@byteschema.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Location</h3>
                    <p className="text-slate-600">Available Worldwide</p>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <Card
                className={`bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-2xl overflow-hidden relative group transition-all duration-1000 ${
                  visibleSections.has("contact-cta") ? "animate-slideInRight opacity-100" : "opacity-0 translate-x-10"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent group-hover:from-orange-300/30 transition-all duration-500" />
                <CardContent className="p-12 relative z-10 text-center">
                  <h3 className="text-3xl font-bold mb-6">Let's Build Something Amazing Together</h3>
                  <p className="text-orange-100 mb-8 leading-relaxed text-lg">
                    Join the growing list of successful businesses that have transformed their digital presence with
                    ByteSchema.
                  </p>
                  <div className="space-y-4">
                    <Button
                      size="lg"
                      className="w-full bg-white text-orange-600 hover:bg-gray-100 font-semibold py-4 text-lg transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-2xl"
                    >
                      <span className="mr-2">Start Your Project Today</span>
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                    <p className="text-orange-200 text-sm">Free consultation • No commitment required</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* <Footer /> -- now global */}
    </div>
  )
}
