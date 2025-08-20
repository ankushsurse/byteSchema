"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
  Code,
  Smartphone,
  ArrowRight,
  CheckCircle,
  Star,
  Shield,
  Rocket,
  Target,
  Palette,
  Search,
  BarChart3,
  Mail,
  Phone,
  MapPin,
  Play,
} from "lucide-react"

export default function WebsiteDevelopmentPage() {
  const [activeTab, setActiveTab] = useState("frontend")
  const [activePlan, setActivePlan] = useState("professional")

  const services = [
    {
      icon: Code,
      title: "Custom Web Development",
      description: "Tailored web applications built with modern frameworks and best practices for optimal performance.",
      features: ["React/Next.js", "Node.js Backend", "API Integration", "Database Design"],
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Mobile-first approach ensuring your website looks perfect on all devices and screen sizes.",
      features: ["Mobile Optimization", "Cross-browser Testing", "Progressive Web Apps", "Touch-friendly UI"],
    },
    {
      icon: Rocket,
      title: "Performance Optimization",
      description: "Lightning-fast websites with optimized code, images, and caching for superior user experience.",
      features: ["Speed Optimization", "SEO Enhancement", "Core Web Vitals", "CDN Integration"],
    },
    {
      icon: Shield,
      title: "Security & Maintenance",
      description: "Robust security measures and ongoing maintenance to keep your website safe and up-to-date.",
      features: ["SSL Certificates", "Security Audits", "Regular Updates", "Backup Solutions"],
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Built-in SEO best practices to help your website rank higher in search engine results.",
      features: ["On-page SEO", "Meta Optimization", "Schema Markup", "Site Speed"],
    },
    {
      icon: BarChart3,
      title: "Analytics & Tracking",
      description: "Comprehensive analytics setup to track user behavior and measure website performance.",
      features: ["Google Analytics", "Conversion Tracking", "User Behavior", "Performance Metrics"],
    },
  ]

  const technologies = {
    frontend: [
      { name: "React", logo: "/placeholder.svg?height=60&width=60", description: "Modern UI library" },
      { name: "Next.js", logo: "/placeholder.svg?height=60&width=60", description: "Full-stack framework" },
      { name: "TypeScript", logo: "/placeholder.svg?height=60&width=60", description: "Type-safe JavaScript" },
      { name: "Tailwind CSS", logo: "/placeholder.svg?height=60&width=60", description: "Utility-first CSS" },
    ],
    backend: [
      { name: "Node.js", logo: "/placeholder.svg?height=60&width=60", description: "JavaScript runtime" },
      { name: "Python", logo: "/placeholder.svg?height=60&width=60", description: "Versatile language" },
      { name: "Express", logo: "/placeholder.svg?height=60&width=60", description: "Web framework" },
      { name: "FastAPI", logo: "/placeholder.svg?height=60&width=60", description: "Modern Python API" },
    ],
    database: [
      { name: "PostgreSQL", logo: "/placeholder.svg?height=60&width=60", description: "Relational database" },
      { name: "MongoDB", logo: "/placeholder.svg?height=60&width=60", description: "NoSQL database" },
      { name: "Redis", logo: "/placeholder.svg?height=60&width=60", description: "In-memory cache" },
      { name: "Supabase", logo: "/placeholder.svg?height=60&width=60", description: "Backend as a service" },
    ],
    cloud: [
      { name: "Vercel", logo: "/placeholder.svg?height=60&width=60", description: "Deployment platform" },
      { name: "AWS", logo: "/placeholder.svg?height=60&width=60", description: "Cloud services" },
      { name: "Docker", logo: "/placeholder.svg?height=60&width=60", description: "Containerization" },
      { name: "GitHub", logo: "/placeholder.svg?height=60&width=60", description: "Version control" },
    ],
  }

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description:
        "We analyze your requirements, target audience, and business goals to create a comprehensive project roadmap.",
      icon: Target,
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description:
        "Our designers create wireframes and prototypes to visualize the user experience and interface design.",
      icon: Palette,
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "We build your website using modern technologies and conduct thorough testing to ensure quality.",
      icon: Code,
    },
    {
      step: "04",
      title: "Launch & Support",
      description: "We deploy your website and provide ongoing support, maintenance, and optimization services.",
      icon: Rocket,
    },
  ]

  const pricingPlans = [
    {
      name: "Starter",
      price: "$2,999",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 5 pages",
        "Responsive design",
        "Basic SEO setup",
        "Contact form",
        "1 month support",
        "SSL certificate",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$5,999",
      description: "Ideal for growing businesses",
      features: [
        "Up to 15 pages",
        "Custom design",
        "Advanced SEO",
        "CMS integration",
        "3 months support",
        "Analytics setup",
        "Performance optimization",
        "Social media integration",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with complex needs",
      features: [
        "Unlimited pages",
        "Custom functionality",
        "Advanced integrations",
        "Multi-language support",
        "12 months support",
        "Dedicated project manager",
        "Priority support",
        "Custom training",
      ],
      popular: false,
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      role: "CEO",
      content:
        "ByteSchema delivered an exceptional website that exceeded our expectations. The team's attention to detail and technical expertise is outstanding.",
      rating: 5,
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Michael Chen",
      company: "GrowthCorp",
      role: "Marketing Director",
      content:
        "Our new website has increased conversions by 40%. The performance optimization and SEO work they did was incredible.",
      rating: 5,
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Emily Rodriguez",
      company: "Creative Agency",
      role: "Founder",
      content:
        "Working with ByteSchema was a pleasure. They understood our vision and brought it to life with beautiful, functional design.",
      rating: 5,
      image: "/placeholder.svg?height=60&width=60",
    },
  ]

  const faqs = [
    {
      question: "How long does it take to build a website?",
      answer:
        "The timeline depends on the complexity and scope of your project. A typical business website takes 4-8 weeks, while more complex applications may take 12-16 weeks.",
    },
    {
      question: "Do you provide ongoing maintenance and support?",
      answer:
        "Yes, we offer comprehensive maintenance packages including security updates, content updates, performance monitoring, and technical support.",
    },
    {
      question: "Will my website be mobile-friendly?",
      answer:
        "All our websites are built with a mobile-first approach and are fully responsive across all devices and screen sizes.",
    },
    {
      question: "Can you help with SEO and digital marketing?",
      answer:
        "Yes, we provide SEO optimization as part of our development process and offer additional digital marketing services to help grow your online presence.",
    },
    {
      question: "What if I need changes after the website is launched?",
      answer:
        "We provide training on content management and offer ongoing support packages. Minor changes are often included in our maintenance plans.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="website-development" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
                  <Code className="w-4 h-4 mr-2" />
                  Website Development
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  Build Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                    Digital Presence
                  </span>
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  Create stunning, high-performance websites that engage your audience and drive business growth. From
                  concept to launch, we deliver exceptional web experiences.
                </p>
              </div>

              {/* Key Benefits */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-slate-700 font-medium">Fast Loading</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-slate-700 font-medium">SEO Optimized</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-slate-700 font-medium">Mobile Ready</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-slate-700 font-medium">Secure & Reliable</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <span className="flex items-center">
                    Start Your Project
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </span>
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold transition-all duration-300 bg-transparent"
                >
                  <span className="flex items-center">
                    <Play className="mr-2 w-5 h-5" />
                    View Portfolio
                  </span>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">150+</div>
                  <div className="text-sm text-slate-600">Websites Built</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">98%</div>
                  <div className="text-sm text-slate-600">Client Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">24/7</div>
                  <div className="text-sm text-slate-600">Support Available</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Website Development"
                  width={600}
                  height={400}
                  className="rounded-xl"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl transform -rotate-3 opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Our Website Development Services</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive web development solutions tailored to your business needs and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Modern Technology Stack</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We use cutting-edge technologies to build fast, secure, and scalable websites.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-1 shadow-lg flex">
              {Object.keys(technologies).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg"
                      : "text-slate-600 hover:text-orange-600"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Technology Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {technologies[activeTab as keyof typeof technologies].map((tech, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={tech.logo || "/placeholder.svg"}
                      alt={tech.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{tech.name}</h3>
                  <p className="text-sm text-slate-600">{tech.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Our Development Process</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-orange-600 mb-2">{step.step}</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
                    <p className="text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>

                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 transform -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      {/* <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Transparent Pricing</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Choose the perfect plan for your business needs. All plans include our quality guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-0 shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  plan.popular
                    ? "bg-gradient-to-br from-orange-500 to-orange-600 text-white scale-105"
                    : "bg-white text-slate-900"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-white text-orange-600 px-4 py-1 font-semibold">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold mb-2">{plan.price}</div>
                  <p className={plan.popular ? "text-orange-100" : "text-slate-600"}>{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className={`w-5 h-5 ${plan.popular ? "text-white" : "text-orange-500"}`} />
                      <span className={plan.popular ? "text-white" : "text-slate-700"}>{feature}</span>
                    </div>
                  ))}
                  <div className="pt-6">
                    <Button
                      className={`w-full py-3 font-semibold transition-all duration-300 ${
                        plan.popular
                          ? "bg-white text-orange-600 hover:bg-orange-50"
                          : "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                      }`}
                    >
                      Get Started
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">What Our Clients Say</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center space-x-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-bold text-slate-900">{testimonial.name}</div>
                      <div className="text-sm text-slate-600">{testimonial.role}</div>
                      <div className="text-sm text-orange-600">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-600">
              Get answers to common questions about our website development services.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{faq.question}</h3>
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Let's discuss your website development needs and create something amazing together.
            </p>
          </div>

          <Card className="border-0 shadow-2xl">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Budget Range</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300">
                      <option>Select budget range</option>
                      <option>$2,000 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000 - $25,000</option>
                      <option>$25,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Project Description *</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    placeholder="Tell us about your project requirements, goals, and timeline..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <span className="flex items-center justify-center">
                      <Mail className="mr-2 w-5 h-5" />
                      Send Message
                    </span>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold transition-all duration-300 bg-transparent"
                  >
                    <span className="flex items-center justify-center">
                      <Phone className="mr-2 w-5 h-5" />
                      Schedule Call
                    </span>
                  </Button>
                </div>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex items-center justify-center space-x-3">
                    <Mail className="w-5 h-5 text-orange-500" />
                    <span className="text-slate-600">hello@byteschema.com</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Phone className="w-5 h-5 text-orange-500" />
                    <span className="text-slate-600">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <MapPin className="w-5 h-5 text-orange-500" />
                    <span className="text-slate-600">San Francisco, CA</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
