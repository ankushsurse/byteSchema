"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Code,
  Smartphone,
  Globe,
  Zap,
  ArrowRight,
  CheckCircle,
  Users,
  Clock,
  Shield,
  Rocket,
  Target,
  TrendingUp,
  Award,
  Play,
  ChevronRight,
  Server,
  Palette,
  Headphones,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"

export default function ServiceDetailPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-white">
      {/* <Header currentPage="services" /> -- now global */}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50/30" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
              <Rocket className="w-4 h-4 mr-2" />
              Professional Services
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Our{" "}
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  Services
                </span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Comprehensive digital solutions designed to accelerate your business growth and digital transformation
                journey.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold transition-all duration-300 bg-transparent"
              >
                <Play className="mr-2 w-5 h-5" />
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Website Development */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Website Development</h3>
                <p className="text-slate-600 mb-6">
                  Custom websites and web applications built with modern technologies for optimal performance and user
                  experience.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Responsive Design
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    SEO Optimization
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Performance Tuning
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>

            {/* Mobile App Development */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Mobile App Development</h3>
                <p className="text-slate-600 mb-6">
                  Native and cross-platform mobile applications that deliver seamless experiences across all devices.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    iOS & Android
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Cross-platform Solutions
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    App Store Optimization
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>

            {/* UI/UX Design */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">UI/UX & Product Design</h3>
                <p className="text-slate-600 mb-6">
                  User-centered design solutions that create intuitive and engaging experiences for your customers.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    User Research
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Wireframing & Prototyping
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Visual Design
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>

            {/* Cloud & DevOps */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Server className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Cloud & DevOps</h3>
                <p className="text-slate-600 mb-6">
                  Scalable cloud infrastructure and DevOps solutions to ensure your applications run smoothly and
                  efficiently.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Cloud Migration
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    CI/CD Pipelines
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Infrastructure as Code
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>

            {/* E-commerce Development */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">E-commerce Development</h3>
                <p className="text-slate-600 mb-6">
                  Complete online store solutions with payment integration, inventory management, and analytics.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Payment Gateway Integration
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Inventory Management
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Analytics & Reporting
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>

            {/* AI & ML Services */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">AI & ML Services</h3>
                <p className="text-slate-600 mb-6">
                  Intelligent automation and machine learning solutions to optimize your business processes and
                  decision-making.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Machine Learning Models
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Process Automation
                  </li>
                  <li className="flex items-center text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 mr-2" />
                    Predictive Analytics
                  </li>
                </ul>
                <Button
                  variant="ghost"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Development Process</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven methodology that ensures quality, efficiency, and client satisfaction at every step
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Discovery & Planning</h3>
                <p className="text-slate-600">
                  We analyze your requirements, define project scope, and create a detailed roadmap for success.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Design & Prototyping</h3>
                <p className="text-slate-600">
                  Creating wireframes, mockups, and interactive prototypes to visualize the final product.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Development & Testing</h3>
                <p className="text-slate-600">
                  Building your solution with clean code, rigorous testing, and continuous quality assurance.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Launch & Support</h3>
                <p className="text-slate-600">
                  Deploying your solution and providing ongoing maintenance, updates, and technical support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose ByteSchema?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We combine technical expertise with business acumen to deliver solutions that drive real results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Expert Team */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Expert Team</h3>
                <p className="text-slate-600">
                  Our team of experienced developers, designers, and strategists brings years of expertise to every
                  project.
                </p>
              </CardContent>
            </Card>

            {/* Fast Delivery */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Fast Delivery</h3>
                <p className="text-slate-600">
                  We use agile methodologies and efficient workflows to deliver high-quality solutions on time and
                  within budget.
                </p>
              </CardContent>
            </Card>

            {/* 24/7 Support */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">24/7 Support</h3>
                <p className="text-slate-600">
                  Our dedicated support team is available around the clock to ensure your applications run smoothly.
                </p>
              </CardContent>
            </Card>

            {/* Quality Assurance */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Quality Assurance</h3>
                <p className="text-slate-600">
                  Rigorous testing and quality assurance processes ensure that every solution meets the highest
                  standards.
                </p>
              </CardContent>
            </Card>

            {/* Scalable Solutions */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Scalable Solutions</h3>
                <p className="text-slate-600">
                  We build solutions that grow with your business, ensuring long-term success and adaptability.
                </p>
              </CardContent>
            </Card>

            {/* Proven Track Record */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Proven Track Record</h3>
                <p className="text-slate-600">
                  With 500+ successful projects and 98% client satisfaction rate, we have a proven track record of
                  excellence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
              <p className="text-xl mb-8 text-orange-100">
                Let's discuss your requirements and create a solution that drives results for your business.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Call Us</p>
                    <p className="text-orange-100">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Email Us</p>
                    <p className="text-orange-100">hello@byteschema.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Visit Us</p>
                    <p className="text-orange-100">123 Tech Street, Digital City, DC 12345</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Contact Form */}
            <Card className="bg-white border-0 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Get Your Free Consultation</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Company</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Service Interested In</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200">
                      <option>Select a service</option>
                      <option>Website Development</option>
                      <option>Mobile App Development</option>
                      <option>UI/UX Design</option>
                      <option>Cloud & DevOps</option>
                      <option>E-commerce Development</option>
                      <option>AI & ML Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Project Details</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                      placeholder="Tell us about your project requirements..."
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 text-lg font-semibold">
                    Get Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* <Footer /> -- now global */}
    </div>
  )
}
