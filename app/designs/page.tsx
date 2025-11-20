import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Palette, Moon, Sun, Zap, Sparkles, BarChart3, Eye, ArrowRight } from "lucide-react"

export default function DesignsPage() {
  const designs = [
    {
      id: "modern-dark",
      name: "Modern Dark",
      description: "Sleek dark theme with gradient accents and modern typography",
      icon: Moon,
      color: "from-gray-900 to-black",
      features: ["Dark theme", "Gradient cards", "Backdrop blur", "Neon accents"],
      path: "/designs/modern-dark",
    },
    {
      id: "minimal-light",
      name: "Minimal Light",
      description: "Clean, minimal design focused on content and readability",
      icon: Sun,
      color: "from-white to-gray-50",
      features: ["Light theme", "Clean typography", "Minimal UI", "High contrast"],
      path: "/designs/minimal-light",
    },
    {
      id: "neon-cyber",
      name: "Neon Cyber",
      description: "Futuristic cyberpunk aesthetic with neon colors and effects",
      icon: Zap,
      color: "from-black via-purple-900 to-cyan-900",
      features: ["Cyberpunk theme", "Neon effects", "Grid background", "Monospace fonts"],
      path: "/designs/neon-cyber",
    },
    {
      id: "glass-morphism",
      name: "Glass Morphism",
      description: "Trendy glass morphism design with colorful gradients",
      icon: Sparkles,
      color: "from-purple-400 via-pink-500 to-red-500",
      features: ["Glass effects", "Colorful gradients", "Backdrop blur", "Floating elements"],
      path: "/designs/glass-morphism",
    },
    {
      id: "financial-pro",
      name: "Financial Pro",
      description: "Professional financial interface with clean data presentation",
      icon: BarChart3,
      color: "from-slate-50 to-white",
      features: ["Professional UI", "Data-focused", "Clean tables", "Business colors"],
      path: "/designs/financial-pro",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Palette className="h-12 w-12 text-blue-600 mr-4" />
            <h1 className="text-4xl font-bold text-gray-900">Design Gallery</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our collection of professionally designed themes for your stock trading platform. Each design
            offers a unique aesthetic and user experience.
          </p>
        </div>

        {/* Design Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {designs.map((design) => (
            <Card key={design.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className={`h-32 bg-gradient-to-r ${design.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <design.icon className="h-16 w-16 text-white/80" />
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Preview
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {design.name}
                  <Eye className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </CardTitle>
                <CardDescription>{design.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {design.features.map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild className="w-full group">
                    <Link href={design.path}>
                      View Design
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Implementation Note */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Implementation Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-blue-800 space-y-2">
              <p>
                <strong>How to use these designs:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>Browse through the design previews above</li>
                <li>Click "View Design" to see the full implementation</li>
                <li>Choose your preferred design style</li>
                <li>The design components can be integrated into your main application</li>
                <li>Each design is fully responsive and includes all necessary styling</li>
              </ol>
              <p className="mt-4 text-sm">
                <strong>Note:</strong> These are complete design implementations that you can use as inspiration or
                directly integrate into your stock trading platform.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
