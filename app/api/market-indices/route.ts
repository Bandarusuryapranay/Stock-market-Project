import { NextResponse } from "next/server"

const mockIndices = [
  { name: "S&P 500", symbol: "SPX", value: 4567.89, change: 23.45, changePercent: 0.52 },
  { name: "Dow Jones", symbol: "DJI", value: 34567.12, change: -45.67, changePercent: -0.13 },
  { name: "NASDAQ", symbol: "IXIC", value: 14234.56, change: 67.89, changePercent: 0.48 },
  { name: "Russell 2000", symbol: "RUT", value: 1987.65, change: 12.34, changePercent: 0.62 },
]

// Alpha Vantage API for market indices
async function fetchIndicesFromAlphaVantage() {
  const apiKey = process.env.ALPHA_VANTAGE_API_KEY

  if (!apiKey) {
    throw new Error("Alpha Vantage API key not configured")
  }

  const indices = []
  const symbols = [
    { symbol: "SPY", name: "S&P 500" }, // SPY ETF as proxy for S&P 500
    { symbol: "DIA", name: "Dow Jones" }, // DIA ETF as proxy for Dow Jones
    { symbol: "QQQ", name: "NASDAQ" }, // QQQ ETF as proxy for NASDAQ
    { symbol: "IWM", name: "Russell 2000" }, // IWM ETF as proxy for Russell 2000
  ]

  for (const { symbol, name } of symbols) {
    try {
      const response = await fetch(
        `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`,
      )

      if (!response.ok) continue

      const data = await response.json()
      const quote = data["Global Quote"]

      if (quote) {
        indices.push({
          name,
          symbol,
          value: Number.parseFloat(quote["05. price"]),
          change: Number.parseFloat(quote["09. change"]),
          changePercent: Number.parseFloat(quote["10. change percent"].replace("%", "")),
        })
      }

      // Add delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 200))
    } catch (error) {
      console.error(`Failed to fetch ${symbol}:`, error)
    }
  }

  return indices
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const useRealAPI = searchParams.get("useRealAPI") === "true" || process.env.USE_REAL_API === "true"

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    if (useRealAPI) {
      try {
        const data = await fetchIndicesFromAlphaVantage()
        if (data.length > 0) {
          return NextResponse.json(data)
        }
      } catch (apiError) {
        console.error("API Error:", apiError)
        console.log("Falling back to mock data for indices")
      }
    }

    // Use mock data (default behavior or fallback)
    // Add random fluctuations to indices
    const updatedIndices = mockIndices.map((index) => {
      const fluctuation = (Math.random() - 0.5) * 10
      return {
        ...index,
        value: Math.max(0, index.value + fluctuation),
        change: index.change + fluctuation,
        changePercent: ((index.change + fluctuation) / index.value) * 100,
      }
    })

    return NextResponse.json(updatedIndices)
  } catch (error) {
    console.error("Error fetching market indices:", error)
    return NextResponse.json({ error: "Failed to fetch market indices" }, { status: 500 })
  }
}
