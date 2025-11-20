"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus, Sparkles, Star, Gem } from "lucide-react"

export default function GlassMorphismDesign() {
  const [stocks] = useState([
    { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24, volume: 45678900 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.42, changePercent: -0.54, volume: 1234567 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, volume: 23456789 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.23, changePercent: -3.21, volume: 87654321 },
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Glass Header */}
      <div className="backdrop-blur-md bg-white/10 border-b border-white/20 sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white drop-shadow-lg">StockTrader Glass</h1>
                <p className="text-sm text-white/80">Glass Morphism Design</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-white/20 text-white border border-white/30 backdrop-blur-md">
                <Star className="h-3 w-3 mr-1" />
                Premium
              </Badge>
              <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative">
        {/* Glass Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Gem className="h-5 w-5 text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">$124,532</div>
                <div className="text-sm text-white/70">Portfolio Value</div>
              </div>
            </div>
            <div className="flex items-center text-green-300">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm">+2.5% today</span>
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-300" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-300">+$3,125</div>
                <div className="text-sm text-white/70">Today's Gain</div>
              </div>
            </div>
            <div className="flex items-center text-green-300">
              <span className="text-sm">+2.57% profit</span>
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Star className="h-5 w-5 text-yellow-300" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">$45,679</div>
                <div className="text-sm text-white/70">Buying Power</div>
              </div>
            </div>
            <div className="flex items-center text-white/70">
              <span className="text-sm">Available to trade</span>
            </div>
          </div>
        </div>

        {/* Glass Watchlist */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                <Star className="h-4 w-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white">My Watchlist</h2>
            </div>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stocks.map((stock) => (
              <div
                key={stock.symbol}
                className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-white text-lg">{stock.symbol}</h3>
                    <p className="text-sm text-white/70 truncate">{stock.name}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-white/60 hover:text-white hover:bg-white/10">
                    <Minus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-2xl font-bold text-white mb-2">${stock.price.toFixed(2)}</div>
                <div className={`flex items-center text-sm ${stock.change >= 0 ? "text-green-300" : "text-red-300"}`}>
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
        </div>

        {/* Glass Market Data */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-white">Market Data</h2>
            </div>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-white/70" />
              <Input
                placeholder="Search stocks..."
                className="w-64 bg-white/10 border-white/20 text-white placeholder-white/50 backdrop-blur-md focus:bg-white/20"
              />
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left py-4 px-6 text-white/80 font-medium">Symbol</th>
                  <th className="text-left py-4 px-6 text-white/80 font-medium">Company</th>
                  <th className="text-right py-4 px-6 text-white/80 font-medium">Price</th>
                  <th className="text-right py-4 px-6 text-white/80 font-medium">Change</th>
                  <th className="text-right py-4 px-6 text-white/80 font-medium">Volume</th>
                  <th className="text-right py-4 px-6 text-white/80 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock, index) => (
                  <tr
                    key={stock.symbol}
                    className={`${index !== stocks.length - 1 ? "border-b border-white/10" : ""} hover:bg-white/5`}
                  >
                    <td className="py-4 px-6 font-bold text-white">{stock.symbol}</td>
                    <td className="py-4 px-6 text-white/80">{stock.name}</td>
                    <td className="py-4 px-6 text-right font-bold text-white">${stock.price.toFixed(2)}</td>
                    <td className={`py-4 px-6 text-right ${stock.change >= 0 ? "text-green-300" : "text-red-300"}`}>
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
                    <td className="py-4 px-6 text-right text-white/70">{stock.volume.toLocaleString()}</td>
                    <td className="py-4 px-6 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/30 text-white hover:bg-white/20 backdrop-blur-md bg-transparent"
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
