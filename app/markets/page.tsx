"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Globe, DollarSign, Settings } from "lucide-react"
import { apiClient, type StockData, type MarketIndex } from "@/lib/api-client"
import { APISettings } from "@/components/api-settings"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
}

export default function MarketsPage() {
  const [indices, setIndices] = useState<MarketIndex[]>([])
  const [topGainers, setTopGainers] = useState<Stock[]>([])
  const [topLosers, setTopLosers] = useState<Stock[]>([])
  const [mostActive, setMostActive] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)
  const [apiConfig, setApiConfig] = useState({ useRealAPI: false, apiProvider: "alphavantage" })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      // Load API configuration
      const config = await apiClient.getConfig()
      setApiConfig(config)

      // Fetch market indices
      const indicesData = await apiClient.fetchMarketIndices()
      setIndices(indicesData)

      // Fetch stocks data
      const stocksData = (await apiClient.fetchStocks()) as StockData[]

      // Sort stocks for different categories
      const sortedByChange = [...stocksData].sort((a, b) => b.changePercent - a.changePercent)
      const sortedByVolume = [...stocksData].sort((a, b) => b.volume - a.volume)

      setTopGainers(sortedByChange.slice(0, 5))
      setTopLosers(sortedByChange.slice(-5).reverse())
      setMostActive(sortedByVolume.slice(0, 5))
    } catch (error) {
      console.error("Failed to load market data:", error)
    } finally {
      setLoading(false)
    }
  }

  const StockList = ({ stocks, title }: { stocks: Stock[]; title: string }) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stocks.map((stock, index) => (
            <div
              key={stock.symbol}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                  {index + 1}
                </div>
                <div>
                  <div className="font-semibold">{stock.symbol}</div>
                  <div className="text-sm text-gray-600">{stock.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${stock.price.toFixed(2)}</div>
                <div className={`text-sm flex items-center ${stock.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {stock.change >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {stock.change >= 0 ? "+" : ""}
                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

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

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Market Overview</h1>
            <p className="text-gray-600">
              {apiConfig.useRealAPI
                ? `Real-time market data from ${apiConfig.apiProvider}`
                : "Mock market data and trending stocks"}
            </p>
          </div>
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

        {/* Market Indices */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {indices.map((index) => (
            <Card key={index.symbol}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{index.name}</CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{index.value.toLocaleString()}</div>
                <div className={`flex items-center text-sm ${index.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {index.change >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {index.change >= 0 ? "+" : ""}
                  {index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Market Movers */}
        <Tabs defaultValue="gainers" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="gainers">Top Gainers</TabsTrigger>
            <TabsTrigger value="losers">Top Losers</TabsTrigger>
            <TabsTrigger value="active">Most Active</TabsTrigger>
          </TabsList>

          <TabsContent value="gainers">
            <StockList stocks={topGainers} title="Top Gainers" />
          </TabsContent>

          <TabsContent value="losers">
            <StockList stocks={topLosers} title="Top Losers" />
          </TabsContent>

          <TabsContent value="active">
            <StockList stocks={mostActive} title="Most Active" />
          </TabsContent>
        </Tabs>

        {/* Market Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="h-5 w-5 mr-2" />
                Market Cap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45.7T</div>
              <p className="text-sm text-gray-600">Total market capitalization</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Trading Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12.4B</div>
              <p className="text-sm text-gray-600">Shares traded today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Market Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="text-green-600 bg-green-100">
                Market Open
              </Badge>
              <p className="text-sm text-gray-600 mt-2">Closes at 4:00 PM EST</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
