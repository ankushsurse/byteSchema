"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  ShoppingCart,
  Zap,
  Globe,
  Smartphone,
  Database,
  Brain,
  Star,
  Quote,
  Calendar,
  MapPin,
  Target,
  Award,
} from "lucide-react"
import Link from "next/link"

export default function RetailMaxCaseStudy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* <Header currentPage="case-studies" /> -- now global */}

      {/* Breadcrumb */}
      <section className="pt-32 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm text-slate-600 mb-8">
            <Link href="/home" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/home#case-studies" className="hover:text-orange-600 transition-colors">
              Case Studies
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">RetailMax Transformation</span>
          </nav>

          <Button
            variant="outline"
            className="mb-8 border-orange-200 text-orange-600 hover:bg-orange-50 bg-transparent"
            asChild
          >
            <Link href="/home#case-studies">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies
            </Link>
          </Button>
        </div>
      </section>

      {/* Hero Section */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6">
                <ShoppingCart className="w-4 h-4 mr-2" />
                E-Commerce Success Story
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                RetailMax
                <span className="block bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  Transformation
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                How we helped RetailMax achieve a 300% increase in online sales through AI-powered personalization and
                seamless user experience design.
              </p>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">300%</div>
                  <div className="text-sm text-slate-600">Sales Increase</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">85%</div>
                  <div className="text-sm text-slate-600">Faster Load Times</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
                  <div className="text-sm text-slate-600">Active Users</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-white text-center">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <p className="text-lg font-medium">RetailMax Platform</p>
                  <p className="text-orange-100">AI-Powered E-Commerce</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <Award className="w-12 h-12 text-orange-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Overview</h2>
              <div className="prose prose-lg text-slate-600 space-y-4">
                <p>
                  RetailMax, a mid-sized fashion retailer, approached ByteSchema with a critical challenge: their
                  outdated e-commerce platform was losing customers to competitors and struggling with poor performance
                  during peak shopping seasons.
                </p>
                <p>
                  Our team delivered a complete digital transformation, implementing cutting-edge AI personalization,
                  modern responsive design, and robust cloud infrastructure that could scale with their growing business
                  needs.
                </p>
                <p>
                  The result was a 300% increase in online sales within six months, dramatically improved customer
                  satisfaction scores, and a platform ready for future growth.
                </p>
              </div>
            </div>

            <div>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Project Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-orange-600 mr-3" />
                      <div>
                        <div className="font-semibold text-slate-900">Duration</div>
                        <div className="text-slate-600 text-sm">4 months</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-orange-600 mr-3" />
                      <div>
                        <div className="font-semibold text-slate-900">Industry</div>
                        <div className="text-slate-600 text-sm">Fashion Retail</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-orange-600 mr-3" />
                      <div>
                        <div className="font-semibold text-slate-900">Team Size</div>
                        <div className="text-slate-600 text-sm">8 specialists</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Target className="w-5 h-5 text-orange-600 mr-3" />
                      <div>
                        <div className="font-semibold text-slate-900">Platform</div>
                        <div className="text-slate-600 text-sm">Web & Mobile</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8">
                <h4 className="font-bold text-slate-900 mb-4">Project Goals</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                    <span className="text-slate-600">Increase online sales conversion</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                    <span className="text-slate-600">Improve site performance</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                    <span className="text-slate-600">Implement AI personalization</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                    <span className="text-slate-600">Create mobile-first experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">The Challenge</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              RetailMax faced multiple critical issues that were impacting their bottom line and customer satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-8 h-8 rotate-180" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Declining Sales</h3>
                <p className="text-slate-600">
                  Online sales had dropped 40% year-over-year due to poor user experience and lack of personalization
                  features.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Performance Issues</h3>
                <p className="text-slate-600">
                  The legacy platform had slow load times (8+ seconds) and frequent crashes during high-traffic periods.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Mobile Experience</h3>
                <p className="text-slate-600">
                  The site wasn't mobile-optimized, causing 70% of mobile users to abandon their shopping carts before
                  checkout.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">The Solution</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We implemented a comprehensive solution addressing each challenge with modern technology and best
              practices.
            </p>
          </div>

          <div className="space-y-16">
            {/* Solution 1 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6">
                  <Brain className="w-4 h-4 mr-2" />
                  AI Personalization Engine
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Smart Product Recommendations</h3>
                <p className="text-slate-600 mb-6">
                  We developed a sophisticated AI-powered recommendation system that analyzes user behavior, purchase
                  history, and browsing patterns to deliver personalized product suggestions in real-time.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Machine learning algorithms for user profiling</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Real-time product recommendation engine</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Dynamic pricing optimization</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-2xl flex items-center justify-center">
                  <Brain className="w-24 h-24 text-white opacity-80" />
                </div>
              </div>
            </div>

            {/* Solution 2 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                  <Zap className="w-4 h-4 mr-2" />
                  Performance Optimization
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Lightning-Fast Performance</h3>
                <p className="text-slate-600 mb-6">
                  We rebuilt the platform using modern technologies and implemented advanced caching strategies, CDN
                  integration, and database optimization to achieve sub-2-second load times.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Next.js with server-side rendering</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Global CDN implementation</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Advanced caching strategies</span>
                  </div>
                </div>
              </div>
              <div className="lg:order-1 relative">
                <div className="aspect-square bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-2xl flex items-center justify-center">
                  <Zap className="w-24 h-24 text-white opacity-80" />
                </div>
              </div>
            </div>

            {/* Solution 3 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Mobile-First Design
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Seamless Mobile Experience</h3>
                <p className="text-slate-600 mb-6">
                  We designed a mobile-first, responsive interface that provides an optimal shopping experience across
                  all devices, with intuitive navigation and streamlined checkout process.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Progressive Web App (PWA) capabilities</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">One-click checkout process</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-slate-600">Touch-optimized interface</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-2xl flex items-center justify-center">
                  <Smartphone className="w-24 h-24 text-white opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Tech Stack</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We used cutting-edge technologies to build a scalable, performant, and maintainable solution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Frontend */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Frontend</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div>Next.js 14</div>
                  <div>React 18</div>
                  <div>TypeScript</div>
                  <div>Tailwind CSS</div>
                  <div>Framer Motion</div>
                </div>
              </CardContent>
            </Card>

            {/* Backend */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Backend</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div>Node.js</div>
                  <div>Express.js</div>
                  <div>GraphQL</div>
                  <div>Redis</div>
                  <div>Stripe API</div>
                </div>
              </CardContent>
            </Card>

            {/* Database */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl flex items-center justify-center mb-6">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Database</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div>PostgreSQL</div>
                  <div>MongoDB</div>
                  <div>Elasticsearch</div>
                  <div>AWS S3</div>
                  <div>CloudFront CDN</div>
                </div>
              </CardContent>
            </Card>

            {/* AI/ML */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center mb-6">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">AI/ML</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div>TensorFlow</div>
                  <div>Python</div>
                  <div>Scikit-learn</div>
                  <div>AWS SageMaker</div>
                  <div>Apache Kafka</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Outcome Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Outstanding Results</h2>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto">
              The transformation delivered exceptional results that exceeded all expectations and set new benchmarks for
              the industry.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">300%</div>
              <div className="text-orange-100">Sales Increase</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">85%</div>
              <div className="text-orange-100">Faster Load Times</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <div className="text-orange-100">Active Users</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">4.9</div>
              <div className="text-orange-100">Customer Rating</div>
            </div>
          </div>

          {/* Client Testimonial */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 max-w-4xl mx-auto">
            <CardContent className="p-8 text-center">
              <Quote className="w-12 h-12 text-white/60 mx-auto mb-6" />
              <blockquote className="text-xl text-white mb-6 italic">
                "ByteSchema transformed our business completely. The new platform not only looks amazing but performs
                incredibly well. Our sales have tripled, and our customers love the personalized shopping experience.
                This partnership has been game-changing for RetailMax."
              </blockquote>
              <div className="flex items-center justify-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Sarah Johnson</div>
                  <div className="text-orange-100 text-sm">CEO, RetailMax</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results with a custom solution tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-orange-200 text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg font-semibold transition-all duration-300 bg-transparent"
              asChild
            >
              <Link href="/home#case-studies">
                View More Cases
                <Globe className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* <Footer /> -- now global */}
    </div>
  )
}
