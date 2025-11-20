"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus } from "lucide-react"

export default function MinimalLightDesign() {
  const [stocks] = useState([
    { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24, volume: 45678900 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.42, changePercent: -0.54, volume: 1234567 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, volume: 23456789 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.23, changePercent: -3.21, volume: 87654321 },
  ])

  return (
    <div className="min-h-screen bg-white">
      {/* Clean Header */}
      <div className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">StockTrader</h1>
                <p className="text-sm text-gray-500">Minimal Light Design</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="text-green-600 border-green-200">
                Market Open
              </Badge>
              <Button className="bg-black text-white hover:bg-gray-800">Start Trading</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Simple Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="text-4xl font-light text-gray-900 mb-2">$124,532</div>
            <div className="text-sm text-gray-500 mb-1">Portfolio Value</div>
            <div className="text-sm text-green-600">+2.5%</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-light text-green-600 mb-2">+$3,125</div>
            <div className="text-sm text-gray-500 mb-1">Today's Gain</div>
            <div className="text-sm text-green-600">+2.57%</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-light text-gray-900 mb-2">$45,679</div>
            <div className="text-sm text-gray-500 mb-1">Buying Power</div>
            <div className="text-sm text-gray-500">Available</div>
          </div>
        </div>

        {/* Clean Watchlist */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Watchlist</h2>
            <Button variant="ghost" size="sm" className="text-gray-500">
              View All
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stocks.map((stock) => (
              <div
                key={stock.symbol}
                className="border border-gray-100 rounded-lg p-6 hover:shadow-sm transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{stock.symbol}</h3>
                    <p className="text-sm text-gray-500">{stock.name}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600 p-1">
                    <Minus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-2xl font-light text-gray-900 mb-2">${stock.price.toFixed(2)}</div>
                <div className={`flex items-center text-sm ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {stock.change >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {stock.change >= 0 ? "+" : ""}
                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simple Market Data */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Market Data</h2>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input placeholder="Search stocks..." className="w-64 border-gray-200 focus:border-gray-400" />
            </div>
          </div>

          <div className="border border-gray-100 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Symbol</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Company</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500">Price</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500">Change</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500">Volume</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500"></th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock, index) => (
                  <tr
                    key={stock.symbol}
                    className={`${index !== stocks.length - 1 ? "border-b border-gray-100" : ""} hover:bg-gray-50`}
                  >
                    <td className="py-4 px-6 font-semibold text-gray-900">{stock.symbol}</td>
                    <td className="py-4 px-6 text-gray-600">{stock.name}</td>
                    <td className="py-4 px-6 text-right font-semibold text-gray-900">${stock.price.toFixed(2)}</td>
                    <td className={`py-4 px-6 text-right ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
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
                    <td className="py-4 px-6 text-right text-gray-500 text-sm">{stock.volume.toLocaleString()}</td>
                    <td className="py-4 px-6 text-right">
                      <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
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
