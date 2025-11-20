import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BarChart3, PieChart, Activity } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Gateway to <span className="text-blue-600">Smart Trading</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Track real-time stock prices, analyze market trends, and make informed investment decisions with our
            comprehensive trading platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/dashboard">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Link href="/markets">View Markets</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Platform?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Real-Time Data</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Get live stock prices and market updates instantly</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Advanced Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Comprehensive charts and technical analysis tools</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <PieChart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Portfolio Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Monitor your investments and track performance</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Activity className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <CardTitle>Market Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Expert analysis and market trend predictions</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Trading?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of traders who trust our platform for their investment needs.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/dashboard">Open Dashboard</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
