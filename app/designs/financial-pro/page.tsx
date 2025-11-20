"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus, BarChart3, PieChart, Activity, DollarSign } from "lucide-react"

export default function FinancialProDesign() {
  const [stocks] = useState([
    { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24, volume: 45678900 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.42, changePercent: -0.54, volume: 1234567 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, volume: 23456789 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.23, changePercent: -3.21, volume: 87654321 },
  ])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">StockTrader Professional</h1>
                <p className="text-sm text-slate-600">Financial Pro Design</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800 border-green-200">Market Open</Badge>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Start Trading</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Professional Stats Grid */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Portfolio Value</CardTitle>
              <PieChart className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">$124,532.18</div>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.5% (+$3,124.67)
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Day's P&L</CardTitle>
              <Activity className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+$3,124.67</div>
              <p className="text-xs text-slate-500">+2.57% unrealized</p>
            </CardContent>
          </Card>

          <Card className="bg-white border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Buying Power</CardTitle>
              <DollarSign className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">$45,678.90</div>
              <p className="text-xs text-slate-500">Available cash</p>
            </CardContent>
          </Card>

          <Card className="bg-white border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Return</CardTitle>
              <BarChart3 className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+18.7%</div>
              <p className="text-xs text-slate-500">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Professional Watchlist */}
        <Card className="bg-white border border-slate-200 shadow-sm mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-slate-900">Watchlist</CardTitle>
                <p className="text-sm text-slate-600 mt-1">Monitor your selected securities</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="text-green-600 border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Live
                </Badge>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4">
              {stocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-slate-50/50"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">{stock.symbol}</h3>
                      <p className="text-sm text-slate-600 truncate">{stock.name}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600">
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-xl font-bold text-slate-900 mb-2">${stock.price.toFixed(2)}</div>
                  <div className={`flex items-center text-sm ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {stock.change >= 0 ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stock.change >= 0 ? "+" : ""}
                    {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Vol: {(stock.volume / 1000000).toFixed(1)}M</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Professional Market Data Table */}
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-slate-900">Market Data</CardTitle>
                <p className="text-sm text-slate-600 mt-1">Real-time quotes and market information</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-slate-400" />
                  <Input placeholder="Search symbols..." className="w-64 border-slate-200 focus:border-blue-500" />
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Symbol</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Company</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Last Price</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Change</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">% Change</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Volume</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((stock, index) => (
                    <tr
                      key={stock.symbol}
                      className={`${index !== stocks.length - 1 ? "border-b border-slate-100" : ""} hover:bg-slate-50`}
                    >
                      <td className="py-3 px-4 font-semibold text-slate-900">{stock.symbol}</td>
                      <td className="py-3 px-4 text-slate-700">{stock.name}</td>
                      <td className="py-3 px-4 text-right font-semibold text-slate-900">${stock.price.toFixed(2)}</td>
                      <td
                        className={`py-3 px-4 text-right font-medium ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {stock.change >= 0 ? "+" : ""}
                        {stock.change.toFixed(2)}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-medium ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        <div className="flex items-center justify-end">
                          {stock.change >= 0 ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {stock.change >= 0 ? "+" : ""}
                          {stock.changePercent.toFixed(2)}%
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-600 text-sm">
                        {(stock.volume / 1000000).toFixed(1)}M
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="outline" size="sm" className="text-xs bg-transparent">
                            <Plus className="h-3 w-3 mr-1" />
                            Watch
                          </Button>
                          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                            Trade
                          </Button>
                        </div>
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
