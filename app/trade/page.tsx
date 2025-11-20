"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Search, CheckCircle, AlertCircle } from "lucide-react"

interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
}

interface Order {
  id: string
  symbol: string
  type: "BUY" | "SELL"
  orderType: "MARKET" | "LIMIT"
  quantity: number
  price?: number
  status: "PENDING" | "FILLED" | "CANCELLED"
  timestamp: string
  total: number
}

export default function TradePage() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  // Trade form state
  const [tradeForm, setTradeForm] = useState({
    action: "BUY" as "BUY" | "SELL",
    orderType: "MARKET" as "MARKET" | "LIMIT",
    quantity: "",
    limitPrice: "",
  })

  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null)

  // Mock stocks data
  const mockStocks: Stock[] = [
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      price: 175.43,
      change: 2.15,
      changePercent: 1.24,
      volume: 45678900,
      marketCap: "2.8T",
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      price: 2847.63,
      change: -15.42,
      changePercent: -0.54,
      volume: 1234567,
      marketCap: "1.8T",
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp.",
      price: 378.85,
      change: 5.67,
      changePercent: 1.52,
      volume: 23456789,
      marketCap: "2.9T",
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc.",
      price: 248.42,
      change: -8.23,
      changePercent: -3.21,
      volume: 87654321,
      marketCap: "789B",
    },
    {
      symbol: "NVDA",
      name: "NVIDIA Corp.",
      price: 456.78,
      change: 34.56,
      changePercent: 8.19,
      volume: 45678900,
      marketCap: "1.1T",
    },
    {
      symbol: "AMD",
      name: "Advanced Micro Devices",
      price: 123.45,
      change: 8.9,
      changePercent: 7.77,
      volume: 23456789,
      marketCap: "200B",
    },
  ]

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Load stocks
    setStocks(mockStocks)
    setSelectedStock(mockStocks[0])
    setLoading(false)

    // Load existing orders
    const savedOrders = localStorage.getItem("orders")
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
  }, [])

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const calculateTotal = () => {
    if (!selectedStock || !tradeForm.quantity) return 0
    const price = tradeForm.orderType === "LIMIT" ? Number.parseFloat(tradeForm.limitPrice) || 0 : selectedStock.price
    return Number.parseFloat(tradeForm.quantity) * price
  }

  const handleTrade = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedStock || !user) {
      setAlert({ type: "error", message: "Please login to place trades" })
      return
    }

    if (!tradeForm.quantity || Number.parseFloat(tradeForm.quantity) <= 0) {
      setAlert({ type: "error", message: "Please enter a valid quantity" })
      return
    }

    if (tradeForm.orderType === "LIMIT" && (!tradeForm.limitPrice || Number.parseFloat(tradeForm.limitPrice) <= 0)) {
      setAlert({ type: "error", message: "Please enter a valid limit price" })
      return
    }

    const total = calculateTotal()

    // Check buying power for BUY orders
    if (tradeForm.action === "BUY" && total > user.buyingPower) {
      setAlert({ type: "error", message: "Insufficient buying power" })
      return
    }

    // Create new order
    const newOrder: Order = {
      id: Date.now().toString(),
      symbol: selectedStock.symbol,
      type: tradeForm.action,
      orderType: tradeForm.orderType,
      quantity: Number.parseFloat(tradeForm.quantity),
      price: tradeForm.orderType === "LIMIT" ? Number.parseFloat(tradeForm.limitPrice) : selectedStock.price,
      status: "FILLED", // Simulate immediate fill for demo
      timestamp: new Date().toISOString(),
      total: total,
    }

    // Update orders
    const updatedOrders = [newOrder, ...orders]
    setOrders(updatedOrders)
    localStorage.setItem("orders", JSON.stringify(updatedOrders))

    // Update user's buying power and portfolio
    const updatedUser = { ...user }
    if (tradeForm.action === "BUY") {
      updatedUser.buyingPower -= total
      updatedUser.portfolioValue += total
    } else {
      updatedUser.buyingPower += total
      updatedUser.portfolioValue -= total
    }

    setUser(updatedUser)
    localStorage.setItem("user", JSON.stringify(updatedUser))

    // Reset form
    setTradeForm({
      action: "BUY",
      orderType: "MARKET",
      quantity: "",
      limitPrice: "",
    })

    setAlert({
      type: "success",
      message: `${tradeForm.action} order for ${tradeForm.quantity} shares of ${selectedStock.symbol} placed successfully!`,
    })

    // Clear alert after 5 seconds
    setTimeout(() => setAlert(null), 5000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-96 bg-gray-300 rounded"></div>
              <div className="h-96 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Center</h1>
          <p className="text-gray-600">Buy and sell stocks with real-time market data</p>
        </div>

        {alert && (
          <Alert className={`mb-6 ${alert.type === "success" ? "border-green-500" : "border-red-500"}`}>
            {alert.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription className={alert.type === "success" ? "text-green-800" : "text-red-800"}>
              {alert.message}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Stock List and Trading Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stock Search and List */}
            <Card>
              <CardHeader>
                <CardTitle>Select Stock</CardTitle>
                <CardDescription>Choose a stock to trade</CardDescription>
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search stocks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 max-h-64 overflow-y-auto">
                  {filteredStocks.map((stock) => (
                    <div
                      key={stock.symbol}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedStock?.symbol === stock.symbol
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedStock(stock)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold">{stock.symbol}</h3>
                          <p className="text-sm text-gray-600 truncate">{stock.name}</p>
                        </div>
                        <Badge variant={stock.change >= 0 ? "default" : "destructive"}>
                          {stock.change >= 0 ? "+" : ""}
                          {stock.changePercent.toFixed(2)}%
                        </Badge>
                      </div>
                      <div className="text-lg font-bold">${stock.price.toFixed(2)}</div>
                      <div
                        className={`flex items-center text-sm ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {stock.change >= 0 ? (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        )}
                        {stock.change >= 0 ? "+" : ""}
                        {stock.change.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trading Form */}
            {selectedStock && (
              <Card>
                <CardHeader>
                  <CardTitle>Place Order - {selectedStock.symbol}</CardTitle>
                  <CardDescription>Current Price: ${selectedStock.price.toFixed(2)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleTrade} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Action</Label>
                        <Select
                          value={tradeForm.action}
                          onValueChange={(value: "BUY" | "SELL") => setTradeForm({ ...tradeForm, action: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="BUY">Buy</SelectItem>
                            <SelectItem value="SELL">Sell</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Order Type</Label>
                        <Select
                          value={tradeForm.orderType}
                          onValueChange={(value: "MARKET" | "LIMIT") =>
                            setTradeForm({ ...tradeForm, orderType: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="MARKET">Market Order</SelectItem>
                            <SelectItem value="LIMIT">Limit Order</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          placeholder="Number of shares"
                          value={tradeForm.quantity}
                          onChange={(e) => setTradeForm({ ...tradeForm, quantity: e.target.value })}
                          min="1"
                          step="1"
                          required
                        />
                      </div>

                      {tradeForm.orderType === "LIMIT" && (
                        <div className="space-y-2">
                          <Label htmlFor="limitPrice">Limit Price</Label>
                          <Input
                            id="limitPrice"
                            type="number"
                            placeholder="Price per share"
                            value={tradeForm.limitPrice}
                            onChange={(e) => setTradeForm({ ...tradeForm, limitPrice: e.target.value })}
                            min="0.01"
                            step="0.01"
                            required
                          />
                        </div>
                      )}
                    </div>

                    {tradeForm.quantity && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Estimated Total:</span>
                          <span className="text-lg font-bold">${calculateTotal().toFixed(2)}</span>
                        </div>
                        {user && (
                          <div className="text-sm text-gray-600 mt-1">
                            Available Buying Power: ${user.buyingPower?.toFixed(2) || "0.00"}
                          </div>
                        )}
                      </div>
                    )}

                    <Button
                      type="submit"
                      className={`w-full ${tradeForm.action === "BUY" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}
                      disabled={!user}
                    >
                      {!user ? "Login to Trade" : `${tradeForm.action} ${selectedStock.symbol}`}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Account Info and Recent Orders */}
          <div className="space-y-6">
            {/* Account Summary */}
            {user && (
              <Card>
                <CardHeader>
                  <CardTitle>Account Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Portfolio Value</span>
                    <span className="font-semibold">${user.portfolioValue?.toFixed(2) || "0.00"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Buying Power</span>
                    <span className="font-semibold text-green-600">${user.buyingPower?.toFixed(2) || "0.00"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Day's Gain/Loss</span>
                    <span
                      className={`font-semibold ${(user.dayGainLoss || 0) >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {(user.dayGainLoss || 0) >= 0 ? "+" : ""}${user.dayGainLoss?.toFixed(2) || "0.00"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Your latest trading activity</CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No orders yet</p>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {orders.slice(0, 10).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Badge variant={order.type === "BUY" ? "default" : "destructive"}>{order.type}</Badge>
                          <div>
                            <div className="font-semibold">{order.symbol}</div>
                            <div className="text-xs text-gray-600">
                              {order.quantity} shares @ ${order.price?.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold">${order.total.toFixed(2)}</div>
                          <Badge
                            variant={
                              order.status === "FILLED"
                                ? "default"
                                : order.status === "PENDING"
                                  ? "secondary"
                                  : "destructive"
                            }
                            className="text-xs"
                          >
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
