"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Search, Plus, Minus, Settings } from "lucide-react"
import { apiClient, type StockData } from "@/lib/api-client"
import { APISettings } from "@/components/api-settings"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function Dashboard() {
  const [stocks, setStocks] = useState<StockData[]>([])
  const [watchlist, setWatchlist] = useState<string[]>(["AAPL", "GOOGL", "MSFT", "TSLA"])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [apiConfig, setApiConfig] = useState({ useRealAPI: false, apiProvider: "alphavantage" })

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Load API config and fetch stocks
    loadData()

    // Set up real-time updates
    const interval = setInterval(() => {
      if (!apiConfig.useRealAPI) {
        // Only add random fluctuations for mock data
        setStocks((prevStocks) =>
          prevStocks.map((stock) => ({
            ...stock,
            price: stock.price + (Math.random() - 0.5) * 2,
            change: (Math.random() - 0.5) * 10,
            changePercent: (Math.random() - 0.5) * 5,
          })),
        )
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [apiConfig.useRealAPI])

  const loadData = async () => {
    setLoading(true)
    try {
      // Load API configuration
      const config = await apiClient.getConfig()
      setApiConfig(config)

      // Fetch stocks data
      const stocksData = (await apiClient.fetchStocks()) as StockData[]
      setStocks(stocksData)
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setLoading(false)
    }
  }

  const addToWatchlist = (symbol: string) => {
    if (!watchlist.includes(symbol)) {
      setWatchlist([...watchlist, symbol])
    }
  }

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(watchlist.filter((s) => s !== symbol))
  }

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const watchlistStocks = stocks.filter((stock) => watchlist.includes(stock.symbol))

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-gray-300 rounded"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Trading Dashboard</h1>
          <div className="flex items-center gap-4">
            <Badge variant={apiConfig.useRealAPI ? "default" : "secondary"}>
              {apiConfig.useRealAPI ? `Real API (${apiConfig.apiProvider})` : "Mock Data"}
            </Badge>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  API Settings
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle>API Configuration</DialogTitle>
                  <DialogDescription>Configure your stock market data source</DialogDescription>
                </DialogHeader>
                <APISettings />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Market Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${user?.portfolioValue?.toFixed(2) || "0.00"}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+2.5%</span> from yesterday
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Day's Gain/Loss</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+${user?.dayGainLoss?.toFixed(2) || "0.00"}</div>
              <p className="text-xs text-muted-foreground">+2.57% today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Buying Power</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${user?.buyingPower?.toFixed(2) || "0.00"}</div>
              <p className="text-xs text-muted-foreground">Available to trade</p>
            </CardContent>
          </Card>
        </div>

        {/* Watchlist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>My Watchlist</CardTitle>
            <CardDescription>Stocks you're tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {watchlistStocks.map((stock) => (
                <div key={stock.symbol} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{stock.symbol}</h3>
                      <p className="text-sm text-gray-600 truncate">{stock.name}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFromWatchlist(stock.symbol)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-lg font-bold">${stock.price.toFixed(2)}</div>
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
          </CardContent>
        </Card>

        {/* Stock Search and List */}
        <Card>
          <CardHeader>
            <CardTitle>Market Data</CardTitle>
            <CardDescription>
              {apiConfig.useRealAPI
                ? `Real-time data from ${apiConfig.apiProvider}`
                : "Mock stock prices and market data"}
            </CardDescription>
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
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Symbol</th>
                    <th className="text-left py-2">Name</th>
                    <th className="text-right py-2">Price</th>
                    <th className="text-right py-2">Change</th>
                    <th className="text-right py-2">Volume</th>
                    <th className="text-right py-2">Market Cap</th>
                    <th className="text-right py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStocks.map((stock) => (
                    <tr key={stock.symbol} className="border-b hover:bg-gray-50">
                      <td className="py-3 font-semibold">{stock.symbol}</td>
                      <td className="py-3 text-sm text-gray-600">{stock.name}</td>
                      <td className="py-3 text-right font-semibold">${stock.price.toFixed(2)}</td>
                      <td className={`py-3 text-right ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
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
                      <td className="py-3 text-right text-sm">{stock.volume.toLocaleString()}</td>
                      <td className="py-3 text-right text-sm">{stock.marketCap}</td>
                      <td className="py-3 text-right">
                        {watchlist.includes(stock.symbol) ? (
                          <Badge variant="secondary">Watching</Badge>
                        ) : (
                          <Button variant="outline" size="sm" onClick={() => addToWatchlist(stock.symbol)}>
                            <Plus className="h-3 w-3 mr-1" />
                            Watch
                          </Button>
                        )}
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
