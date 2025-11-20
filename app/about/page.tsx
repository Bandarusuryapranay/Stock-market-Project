import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Shield, Zap, Award, Globe } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-Time Data",
      description: "Access live market data and real-time stock prices from major exchanges worldwide.",
    },
    {
      icon: Shield,
      title: "Secure Trading",
      description: "Bank-level security with advanced encryption to protect your investments and personal data.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades and access market data with ultra-low latency for optimal trading performance.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "24/7 customer support from our team of financial experts and trading specialists.",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized by industry leaders for innovation and excellence in financial technology.",
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Trade stocks, ETFs, and other securities from markets around the world.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "/placeholder.svg?height=150&width=150",
      bio: "Former Wall Street executive with 15+ years in financial services and fintech innovation.",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "/placeholder.svg?height=150&width=150",
      bio: "Tech veteran who previously led engineering teams at major trading platforms.",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Product",
      image: "/placeholder.svg?height=150&width=150",
      bio: "Product strategist focused on creating intuitive trading experiences for all skill levels.",
    },
    {
      name: "David Kim",
      role: "Head of Security",
      image: "/placeholder.svg?height=150&width=150",
      bio: "Cybersecurity expert ensuring the highest standards of platform and data protection.",
    },
  ]

  const stats = [
    { label: "Active Users", value: "500K+" },
    { label: "Daily Trades", value: "2M+" },
    { label: "Assets Under Management", value: "$50B+" },
    { label: "Countries Served", value: "150+" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About StockTrader Pro</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Empowering traders worldwide with cutting-edge technology and real-time market insights
          </p>
          <Badge variant="secondary" className="text-lg px-6 py-2">
            Trusted by 500,000+ Traders
          </Badge>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To democratize access to financial markets by providing powerful, intuitive trading tools that help both
              novice and experienced traders make informed investment decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Why We Started</h3>
              <p className="text-gray-600 mb-4">
                Founded in 2020, StockTrader Pro was born from the vision of making professional-grade trading tools
                accessible to everyone. Our founders, with decades of combined experience in Wall Street and Silicon
                Valley, recognized the need for a platform that combines institutional-quality data with user-friendly
                design.
              </p>
              <p className="text-gray-600">
                Today, we serve over 500,000 active traders across 150 countries, processing millions of trades daily
                while maintaining the highest standards of security and reliability.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Trading office"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Sets Us Apart</h2>
            <p className="text-xl text-gray-600">Advanced features designed for modern traders</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Traders Worldwide</h2>
            <p className="text-xl opacity-90">Our platform continues to grow and serve the global trading community</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Industry veterans dedicated to your trading success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={150}
                    height={150}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Trust & Security</h3>
              <p className="text-gray-600">
                We prioritize the security of your data and investments above all else, implementing industry-leading
                security measures.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Customer First</h3>
              <p className="text-gray-600">
                Every decision we make is guided by what's best for our users and their trading success.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to provide cutting-edge tools and features that give our users a competitive
                advantage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600 mb-8">Have questions? We'd love to hear from you.</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-gray-600">support@stocktraderpro.com</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Phone</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Address</h3>
              <p className="text-gray-600">
                123 Trading St
                <br />
                Finance City, FC 12345
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
