// API Client utility for handling stock data fetching
export interface StockData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
}

export interface MarketIndex {
  name: string
  symbol: string
  value: number
  change: number
  changePercent: number
}

export interface APIConfig {
  useRealAPI: boolean
  apiProvider: "alphavantage" | "finnhub" | "polygon"
  apiKey?: string
}

class APIClient {
  private config: APIConfig = {
    useRealAPI: false,
    apiProvider: "alphavantage",
  }

  async getConfig(): Promise<APIConfig> {
    try {
      const response = await fetch("/api/config")
      if (response.ok) {
        this.config = await response.json()
      }
    } catch (error) {
      console.error("Failed to fetch API config:", error)
    }
    return this.config
  }

  async updateConfig(config: Partial<APIConfig>): Promise<boolean> {
    try {
      const response = await fetch("/api/config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(config),
      })

      if (response.ok) {
        this.config = { ...this.config, ...config }
        return true
      }
    } catch (error) {
      console.error("Failed to update API config:", error)
    }
    return false
  }

  async fetchStocks(symbol?: string): Promise<StockData | StockData[]> {
    const params = new URLSearchParams()

    if (symbol) {
      params.append("symbol", symbol)
    }

    params.append("useRealAPI", this.config.useRealAPI.toString())
    params.append("apiProvider", this.config.apiProvider)

    const response = await fetch(`/api/stocks?${params}`)

    if (!response.ok) {
      throw new Error("Failed to fetch stock data")
    }

    return response.json()
  }

  async fetchMarketIndices(): Promise<MarketIndex[]> {
    const params = new URLSearchParams()
    params.append("useRealAPI", this.config.useRealAPI.toString())

    const response = await fetch(`/api/market-indices?${params}`)

    if (!response.ok) {
      throw new Error("Failed to fetch market indices")
    }

    return response.json()
  }

  // Method to test API connection
  async testAPIConnection(): Promise<{ success: boolean; message: string }> {
    try {
      const testStock = await this.fetchStocks("AAPL")
      return {
        success: true,
        message: "API connection successful",
      }
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "API connection failed",
      }
    }
  }
}

export const apiClient = new APIClient()
