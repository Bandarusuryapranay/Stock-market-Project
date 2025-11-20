import { NextResponse } from "next/server"

// Mock stock data - In a real application, this would fetch from a financial API
const mockStocks = [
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
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    price: 3247.15,
    change: 12.45,
    changePercent: 0.38,
    volume: 3456789,
    marketCap: "1.6T",
  },
  {
    symbol: "META",
    name: "Meta Platforms Inc.",
    price: 487.32,
    change: -3.21,
    changePercent: -0.65,
    volume: 15678900,
    marketCap: "1.2T",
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

// Alpha Vantage API functions
async function fetchFromAlphaVantage(symbol?: string) {
  const apiKey = process.env.ALPHA_VANTAGE_API_KEY

  if (!apiKey) {
    throw new Error("Alpha Vantage API key not configured")
  }

  if (symbol) {
    // Fetch single stock quote
    const response = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`,
    )

    if (!response.ok) {
      throw new Error("Failed to fetch from Alpha Vantage")
    }

    const data = await response.json()
    const quote = data["Global Quote"]

    if (!quote) {
      throw new Error("Stock not found")
    }

    return {
      symbol: quote["01. symbol"],
      name: quote["01. symbol"], // Alpha Vantage doesn't provide company name in quote
      price: Number.parseFloat(quote["05. price"]),
      change: Number.parseFloat(quote["09. change"]),
      changePercent: Number.parseFloat(quote["10. change percent"].replace("%", "")),
      volume: Number.parseInt(quote["06. volume"]),
      marketCap: "N/A", // Not available in basic quote
    }
  } else {
    // For multiple stocks, we'll need to make multiple API calls
    // This is a simplified version - in production, you'd want to batch these
    const symbols = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN", "META", "NVDA", "AMD"]
    const stocks = []

    for (const sym of symbols) {
      try {
        const stock = await fetchFromAlphaVantage(sym)
        stocks.push(stock)
        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200))
      } catch (error) {
        console.error(`Failed to fetch ${sym}:`, error)
        // Fall back to mock data for this symbol
        const mockStock = mockStocks.find((s) => s.symbol === sym)
        if (mockStock) stocks.push(mockStock)
      }
    }

    return stocks
  }
}

// Finnhub API functions
async function fetchFromFinnhub(symbol?: string) {
  const apiKey = process.env.FINNHUB_API_KEY

  if (!apiKey) {
    throw new Error("Finnhub API key not configured")
  }

  if (symbol) {
    // Fetch quote and company profile
    const [quoteResponse, profileResponse] = await Promise.all([
      fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`),
      fetch(`https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${apiKey}`),
    ])

    if (!quoteResponse.ok || !profileResponse.ok) {
      throw new Error("Failed to fetch from Finnhub")
    }

    const quote = await quoteResponse.json()
    const profile = await profileResponse.json()

    return {
      symbol: symbol,
      name: profile.name || symbol,
      price: quote.c, // current price
      change: quote.d, // change
      changePercent: quote.dp, // change percent
      volume: 0, // Not available in basic quote
      marketCap: profile.marketCapitalization ? `${(profile.marketCapitalization / 1000).toFixed(1)}B` : "N/A",
    }
  } else {
    const symbols = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN", "META", "NVDA", "AMD"]
    const stocks = []

    for (const sym of symbols) {
      try {
        const stock = await fetchFromFinnhub(sym)
        stocks.push(stock)
      } catch (error) {
        console.error(`Failed to fetch ${sym}:`, error)
        const mockStock = mockStocks.find((s) => s.symbol === sym)
        if (mockStock) stocks.push(mockStock)
      }
    }

    return stocks
  }
}

// Polygon API functions
async function fetchFromPolygon(symbol?: string) {
  const apiKey = process.env.POLYGON_API_KEY

  if (!apiKey) {
    throw new Error("Polygon API key not configured")
  }

  if (symbol) {
    // Get previous close for the symbol
    const response = await fetch(`https://api.polygon.io/v2/aggs/ticker/${symbol}/prev?adjusted=true&apikey=${apiKey}`)

    if (!response.ok) {
      throw new Error("Failed to fetch from Polygon")
    }

    const data = await response.json()
    const result = data.results?.[0]

    if (!result) {
      throw new Error("Stock not found")
    }

    return {
      symbol: symbol,
      name: symbol, // Polygon doesn't provide company name in this endpoint
      price: result.c, // close price
      change: result.c - result.o, // close - open
      changePercent: ((result.c - result.o) / result.o) * 100,
      volume: result.v,
      marketCap: "N/A",
    }
  } else {
    const symbols = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN", "META", "NVDA", "AMD"]
    const stocks = []

    for (const sym of symbols) {
      try {
        const stock = await fetchFromPolygon(sym)
        stocks.push(stock)
      } catch (error) {
        console.error(`Failed to fetch ${sym}:`, error)
        const mockStock = mockStocks.find((s) => s.symbol === sym)
        if (mockStock) stocks.push(mockStock)
      }
    }

    return stocks
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get("symbol")
    const useRealAPI = searchParams.get("useRealAPI") === "true" || process.env.USE_REAL_API === "true"
    const apiProvider = searchParams.get("apiProvider") || process.env.API_PROVIDER || "alphavantage"

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    if (useRealAPI) {
      try {
        let data

        switch (apiProvider) {
          case "finnhub":
            data = await fetchFromFinnhub(symbol || undefined)
            break
          case "polygon":
            data = await fetchFromPolygon(symbol || undefined)
            break
          case "alphavantage":
          default:
            data = await fetchFromAlphaVantage(symbol || undefined)
            break
        }

        return NextResponse.json(data)
      } catch (apiError) {
        console.error("API Error:", apiError)
        // Fall back to mock data if API fails
        console.log("Falling back to mock data")
      }
    }

    // Use mock data (default behavior or fallback)
    if (symbol) {
      const stock = mockStocks.find((s) => s.symbol === symbol.toUpperCase())
      if (!stock) {
        return NextResponse.json({ error: "Stock not found" }, { status: 404 })
      }

      // Add some random price fluctuation for mock data
      const fluctuation = (Math.random() - 0.5) * 2
      const updatedStock = {
        ...stock,
        price: Math.max(0, stock.price + fluctuation),
        change: stock.change + fluctuation,
        changePercent: ((stock.change + fluctuation) / stock.price) * 100,
      }

      return NextResponse.json(updatedStock)
    }

    // Return all stocks with slight random fluctuations for mock data
    const updatedStocks = mockStocks.map((stock) => {
      const fluctuation = (Math.random() - 0.5) * 2
      return {
        ...stock,
        price: Math.max(0, stock.price + fluctuation),
        change: stock.change + fluctuation,
        changePercent: ((stock.change + fluctuation) / stock.price) * 100,
      }
    })

    return NextResponse.json(updatedStocks)
  } catch (error) {
    console.error("Error fetching stocks:", error)
    return NextResponse.json({ error: "Failed to fetch stock data" }, { status: 500 })
  }
}
