"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus, Zap, Target, Activity } from "lucide-react"

export default function NeonCyberDesign() {
  const [stocks] = useState([
    { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24, volume: 45678900 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.42, changePercent: -0.54, volume: 1234567 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, volume: 23456789 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.23, changePercent: -3.21, volume: 87654321 },
  ])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Neon Header */}
      <div className="border-b border-cyan-500/30 bg-black/90 backdrop-blur-sm sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center relative">
                <Zap className="h-7 w-7 text-white" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur-lg opacity-50"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  CYBER TRADER
                </h1>
                <p className="text-sm text-cyan-400 font-mono">Neon Cyber Design</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500/20 text-green-400 border border-green-500/50 shadow-lg shadow-green-500/20">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                LIVE FEED
              </Badge>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 shadow-lg shadow-cyan-500/25 border border-cyan-500/50">
                JACK IN
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative">
        {/* Neon Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gray-900/50 border border-cyan-500/30 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
              <CardTitle className="text-sm font-medium text-cyan-300 font-mono">PORTFOLIO_VALUE</CardTitle>
              <Target className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold text-white font-mono">$124,532.18</div>
              <p className="text-xs text-green-400 flex items-center mt-1 font-mono">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.5% PROFIT_MARGIN
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border border-purple-500/30 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
              <CardTitle className="text-sm font-medium text-purple-300 font-mono">DAILY_GAINS</CardTitle>
              <Activity className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold text-green-400 font-mono">+$3,124.67</div>
              <p className="text-xs text-green-400 font-mono">+2.57% SURGE</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border border-pink-500/30 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-transparent"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
              <CardTitle className="text-sm font-medium text-pink-300 font-mono">BUYING_POWER</CardTitle>
              <Zap className="h-4 w-4 text-pink-400" />
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold text-white font-mono">$45,678.90</div>
              <p className="text-xs text-pink-400 font-mono">READY_TO_DEPLOY</p>
            </CardContent>
          </Card>
        </div>

        {/* Cyber Watchlist */}
        <Card className="bg-gray-900/50 border border-cyan-500/30 backdrop-blur-sm mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
          <CardHeader className="relative">
            <CardTitle className="text-white flex items-center font-mono">
              <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-pulse shadow-lg shadow-cyan-400/50"></div>
              NEURAL_WATCHLIST
            </CardTitle>
            <p className="text-cyan-400 font-mono text-sm">REAL_TIME_MATRIX_DATA</p>
          </CardHeader>
          <CardContent className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="bg-black/50 border border-cyan-500/20 rounded-lg p-4 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-300"></div>
                  <div className="flex justify-between items-start mb-3 relative">
                    <div>
                      <h3 className="font-bold text-white text-lg font-mono">{stock.symbol}</h3>
                      <p className="text-sm text-gray-400 truncate font-mono">{stock.name}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 hover:bg-red-500/20">
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-2xl font-bold text-white mb-2 font-mono">${stock.price.toFixed(2)}</div>
                  <div
                    className={`flex items-center text-sm font-mono ${stock.change >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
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

        {/* Cyber Market Data */}
        <Card className="bg-gray-900/50 border border-purple-500/30 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
          <CardHeader className="relative">
            <CardTitle className="text-white font-mono">MARKET_MATRIX</CardTitle>
            <p className="text-purple-400 font-mono text-sm">LIVE_DATA_STREAM</p>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-cyan-400" />
              <Input
                placeholder="SEARCH_STOCKS..."
                className="max-w-sm bg-black/50 border-cyan-500/30 text-white placeholder-gray-500 font-mono focus:border-cyan-500/50"
              />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-cyan-500/30">
                    <th className="text-left py-3 text-cyan-300 font-mono text-sm">SYMBOL</th>
                    <th className="text-left py-3 text-cyan-300 font-mono text-sm">ENTITY</th>
                    <th className="text-right py-3 text-cyan-300 font-mono text-sm">PRICE</th>
                    <th className="text-right py-3 text-cyan-300 font-mono text-sm">DELTA</th>
                    <th className="text-right py-3 text-cyan-300 font-mono text-sm">VOLUME</th>
                    <th className="text-right py-3 text-cyan-300 font-mono text-sm">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((stock) => (
                    <tr
                      key={stock.symbol}
                      className="border-b border-gray-800/50 hover:bg-cyan-500/5 transition-colors"
                    >
                      <td className="py-4 font-bold text-white font-mono">{stock.symbol}</td>
                      <td className="py-4 text-gray-300 font-mono text-sm">{stock.name}</td>
                      <td className="py-4 text-right font-bold text-white font-mono">${stock.price.toFixed(2)}</td>
                      <td
                        className={`py-4 text-right font-mono ${stock.change >= 0 ? "text-green-400" : "text-red-400"}`}
                      >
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
                      <td className="py-4 text-right text-gray-300 font-mono text-sm">
                        {stock.volume.toLocaleString()}
                      </td>
                      <td className="py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 font-mono bg-transparent"
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          TRACK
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
