"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, PieChart, BarChart3, Plus, AlertCircle } from "lucide-react"
import Link from "next/link"

interface Holding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  gainLoss: number
  gainLossPercent: number
}

interface Transaction {
  id: string
  symbol: string
  type: "BUY" | "SELL"
  shares: number
  price: number
  date: string
  total: number
}

export default function PortfolioPage() {
  const [user, setUser] = useState<any>(null)
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Load orders and convert to holdings and transactions
    const ordersData = localStorage.getItem("orders")
    if (ordersData) {
      const orders = JSON.parse(ordersData)

      // Convert orders to transactions
      const transactionsList: Transaction[] = orders.map((order: any) => ({
        id: order.id,
        symbol: order.symbol,
        type: order.type,
        shares: order.quantity,
        price: order.price,
        date: new Date(order.timestamp).toLocaleDateString(),
        total: order.total,
      }))
      setTransactions(transactionsList)

      // Calculate holdings from orders
      const holdingsMap = new Map<string, any>()

      orders.forEach((order: any) => {
        const existing = holdingsMap.get(order.symbol) || {
          symbol: order.symbol,
          name: getStockName(order.symbol),
          shares: 0,
          totalCost: 0,
          transactions: [],
        }

        if (order.type === "BUY") {
          existing.shares += order.quantity
          existing.totalCost += order.total
        } else {
          existing.shares -= order.quantity
          existing.totalCost -= order.total
        }

        existing.transactions.push(order)
        holdingsMap.set(order.symbol, existing)
      })

      // Convert to holdings array and calculate current values
      const holdingsList: Holding[] = Array.from(holdingsMap.values())
        .filter((holding) => holding.shares > 0)
        .map((holding) => {
          const avgCost = holding.totalCost / holding.shares
          const currentPrice = getCurrentPrice(holding.symbol)
          const totalValue = holding.shares * currentPrice
          const gainLoss = totalValue - holding.shares * avgCost
          const gainLossPercent = (gainLoss / (holding.shares * avgCost)) * 100

          return {
            symbol: holding.symbol,
            name: holding.name,
            shares: holding.shares,
            avgCost,
            currentPrice,
            totalValue,
            gainLoss,
            gainLossPercent,
          }
        })

      setHoldings(holdingsList)
    }

    setLoading(false)
  }, [])

  // Helper function to get stock name
  const getStockName = (symbol: string): string => {
    const stockNames: { [key: string]: string } = {
      AAPL: "Apple Inc.",
      GOOGL: "Alphabet Inc.",
      MSFT: "Microsoft Corp.",
      TSLA: "Tesla Inc.",
      NVDA: "NVIDIA Corp.",
      AMD: "Advanced Micro Devices",
      AMZN: "Amazon.com Inc.",
      META: "Meta Platforms Inc.",
    }
    return stockNames[symbol] || symbol
  }

  // Helper function to get current price (mock)
  const getCurrentPrice = (symbol: string): number => {
    const prices: { [key: string]: number } = {
      AAPL: 175.43,
      GOOGL: 2847.63,
      MSFT: 378.85,
      TSLA: 248.42,
      NVDA: 456.78,
      AMD: 123.45,
      AMZN: 3247.15,
      META: 487.32,
    }
    return prices[symbol] || 100
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Login Required</h2>
            <p className="text-gray-600 mb-6">Please login to view your portfolio</p>
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const totalValue = holdings.reduce((sum, holding) => sum + holding.totalValue, 0)
  const totalGainLoss = holdings.reduce((sum, holding) => sum + holding.gainLoss, 0)
  const totalGainLossPercent = totalValue > 0 ? (totalGainLoss / (totalValue - totalGainLoss)) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Portfolio</h1>
            <p className="text-gray-600">
              Welcome back, {user.firstName} {user.lastName}
            </p>
          </div>
          <Button asChild>
            <Link href="/trade">
              <Plus className="h-4 w-4 mr-2" />
              New Trade
            </Link>
          </Button>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <PieChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">${totalValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Portfolio value</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div
                className={`text-xl sm:text-2xl font-bold ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {totalGainLoss >= 0 ? "+" : ""}${totalGainLoss.toLocaleString()}
              </div>
              <p className={`text-xs ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                {totalGainLoss >= 0 ? "+" : ""}
                {totalGainLossPercent.toFixed(2)}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Day's Change</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-600">
                +${user.dayGainLoss?.toFixed(2) || "0.00"}
              </div>
              <p className="text-xs text-green-600">+1.75% today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cash Balance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">${user.buyingPower?.toFixed(2) || "0.00"}</div>
              <p className="text-xs text-muted-foreground">Available to invest</p>
            </CardContent>
          </Card>
        </div>

        {holdings.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Holdings Yet</h3>
              <p className="text-gray-600 mb-6">Start building your portfolio by making your first trade</p>
              <Button asChild>
                <Link href="/trade">Start Trading</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Portfolio Details */
          <Tabs defaultValue="holdings" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="holdings">Holdings</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="holdings">
              <Card>
                <CardHeader>
                  <CardTitle>Current Holdings</CardTitle>
                  <CardDescription>Your stock positions and performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Symbol</th>
                          <th className="text-left py-2 hidden sm:table-cell">Name</th>
                          <th className="text-right py-2">Shares</th>
                          <th className="text-right py-2 hidden md:table-cell">Avg Cost</th>
                          <th className="text-right py-2 hidden lg:table-cell">Current Price</th>
                          <th className="text-right py-2">Total Value</th>
                          <th className="text-right py-2">Gain/Loss</th>
                        </tr>
                      </thead>
                      <tbody>
                        {holdings.map((holding) => (
                          <tr key={holding.symbol} className="border-b hover:bg-gray-50">
                            <td className="py-3 font-semibold">{holding.symbol}</td>
                            <td className="py-3 text-sm text-gray-600 hidden sm:table-cell">{holding.name}</td>
                            <td className="py-3 text-right">{holding.shares}</td>
                            <td className="py-3 text-right hidden md:table-cell">${holding.avgCost.toFixed(2)}</td>
                            <td className="py-3 text-right hidden lg:table-cell">${holding.currentPrice.toFixed(2)}</td>
                            <td className="py-3 text-right font-semibold">${holding.totalValue.toLocaleString()}</td>
                            <td
                              className={`py-3 text-right ${holding.gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              <div className="flex items-center justify-end">
                                {holding.gainLoss >= 0 ? (
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                ) : (
                                  <TrendingDown className="h-3 w-3 mr-1" />
                                )}
                                <div className="text-right">
                                  <div className="text-sm font-semibold">
                                    {holding.gainLoss >= 0 ? "+" : ""}${holding.gainLoss.toFixed(2)}
                                  </div>
                                  <div className="text-xs">
                                    ({holding.gainLoss >= 0 ? "+" : ""}
                                    {holding.gainLossPercent.toFixed(2)}%)
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transactions">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>Your recent buy and sell orders</CardDescription>
                </CardHeader>
                <CardContent>
                  {transactions.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No transactions yet</p>
                  ) : (
                    <div className="space-y-4">
                      {transactions.map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <Badge variant={transaction.type === "BUY" ? "default" : "destructive"}>
                              {transaction.type}
                            </Badge>
                            <div>
                              <div className="font-semibold">{transaction.symbol}</div>
                              <div className="text-sm text-gray-600">{transaction.date}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">
                              {transaction.shares} shares @ ${transaction.price.toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-600">Total: ${transaction.total.toLocaleString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Asset Allocation</CardTitle>
                    <CardDescription>Portfolio distribution by stock</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {holdings.length === 0 ? (
                      <p className="text-center text-gray-500 py-8">No holdings to display</p>
                    ) : (
                      <div className="space-y-4">
                        {holdings.map((holding) => {
                          const percentage = (holding.totalValue / totalValue) * 100
                          return (
                            <div key={holding.symbol} className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                                <span className="font-medium">{holding.symbol}</span>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold">{percentage.toFixed(1)}%</div>
                                <div className="text-sm text-gray-600">${holding.totalValue.toLocaleString()}</div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                    <CardDescription>Key portfolio statistics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>Total Return</span>
                        <span className={`font-semibold ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {totalGainLoss >= 0 ? "+" : ""}
                          {totalGainLossPercent.toFixed(2)}%
                        </span>
                      </div>
                      {holdings.length > 0 && (
                        <>
                          <div className="flex justify-between">
                            <span>Best Performer</span>
                            <span className="font-semibold text-green-600">
                              {
                                holdings.reduce((best, current) =>
                                  current.gainLossPercent > best.gainLossPercent ? current : best,
                                ).symbol
                              }{" "}
                              (+
                              {holdings
                                .reduce((best, current) =>
                                  current.gainLossPercent > best.gainLossPercent ? current : best,
                                )
                                .gainLossPercent.toFixed(2)}
                              %)
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Largest Position</span>
                            <span className="font-semibold">
                              {
                                holdings.reduce((largest, current) =>
                                  current.totalValue > largest.totalValue ? current : largest,
                                ).symbol
                              }{" "}
                              (
                              {(
                                (holdings.reduce((largest, current) =>
                                  current.totalValue > largest.totalValue ? current : largest,
                                ).totalValue /
                                  totalValue) *
                                100
                              ).toFixed(1)}
                              %)
                            </span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span>Number of Holdings</span>
                        <span className="font-semibold">{holdings.length}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
