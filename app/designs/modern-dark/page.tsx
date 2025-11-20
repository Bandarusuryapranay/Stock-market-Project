"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus, BarChart3, PieChart, Activity } from "lucide-react"

export default function ModernDarkDesign() {
  const [stocks] = useState([
    { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24, volume: 45678900 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.42, changePercent: -0.54, volume: 1234567 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, volume: 23456789 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.23, changePercent: -3.21, volume: 87654321 },
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <div className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  StockTrader Pro
                </h1>
                <p className="text-sm text-gray-400">Modern Dark Design</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Live Data</Badge>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Portfolio Value</CardTitle>
              <PieChart className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">$124,532.18</div>
              <p className="text-xs text-green-400 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.5% from yesterday
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Day's Gain/Loss</CardTitle>
              <BarChart3 className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">+$3,124.67</div>
              <p className="text-xs text-green-400">+2.57% today</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Buying Power</CardTitle>
              <Activity className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">$45,678.90</div>
              <p className="text-xs text-gray-400">Available to trade</p>
            </CardContent>
          </Card>
        </div>

        {/* Watchlist */}
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
              Live Watchlist
            </CardTitle>
            <CardDescription className="text-gray-400">Real-time stock prices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="bg-gray-700/30 border border-gray-600 rounded-xl p-4 hover:bg-gray-700/50 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-white text-lg">{stock.symbol}</h3>
                      <p className="text-sm text-gray-400 truncate">{stock.name}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400">
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">${stock.price.toFixed(2)}</div>
                  <div className={`flex items-center text-sm ${stock.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {stock.change >= 0 ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    {stock.change >= 0 ? "+" : ""}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Market Data */}
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Market Data</CardTitle>
            <CardDescription className="text-gray-400">Real-time stock prices and market data</CardDescription>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search stocks..."
                className="max-w-sm bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 text-gray-300 font-medium">Symbol</th>
                    <th className="text-left py-3 text-gray-300 font-medium">Name</th>
                    <th className="text-right py-3 text-gray-300 font-medium">Price</th>
                    <th className="text-right py-3 text-gray-300 font-medium">Change</th>
                    <th className="text-right py-3 text-gray-300 font-medium">Volume</th>
                    <th className="text-right py-3 text-gray-300 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((stock) => (
                    <tr key={stock.symbol} className="border-b border-gray-700/50 hover:bg-gray-700/20">
                      <td className="py-4 font-bold text-white">{stock.symbol}</td>
                      <td className="py-4 text-gray-300">{stock.name}</td>
                      <td className="py-4 text-right font-bold text-white">${stock.price.toFixed(2)}</td>
                      <td className={`py-4 text-right ${stock.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                        <div className="flex items-center justify-end">
                          {stock.change >= 0 ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {stock.change >= 0 ? "+" : ""}
                          {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                        </div>
                      </td>
                      <td className="py-4 text-right text-gray-300">{stock.volume.toLocaleString()}</td>
                      <td className="py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-blue-500/50 text-blue-400 hover:bg-blue-500/20 bg-transparent"
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          Watch
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
