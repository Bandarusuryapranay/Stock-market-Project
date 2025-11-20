import { NextResponse } from "next/server"

// API Configuration endpoint
export async function GET() {
  return NextResponse.json({
    useRealAPI: process.env.USE_REAL_API === "true",
    apiKey: process.env.ALPHA_VANTAGE_API_KEY || "",
    apiProvider: process.env.API_PROVIDER || "alphavantage", // alphavantage, finnhub, polygon
  })
}

export async function POST(request: Request) {
  try {
    const { useRealAPI } = await request.json()

    // In a real app, you might want to store this in a database
    // For now, we'll just return the current setting
    return NextResponse.json({
      success: true,
      useRealAPI,
      message: `API mode ${useRealAPI ? "enabled" : "disabled"}`,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update API configuration" }, { status: 500 })
  }
}
