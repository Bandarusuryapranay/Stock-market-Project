"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Settings, CheckCircle, AlertCircle, Info } from "lucide-react"
import { apiClient, type APIConfig } from "@/lib/api-client"

export function APISettings() {
  const [config, setConfig] = useState<APIConfig>({
    useRealAPI: false,
    apiProvider: "alphavantage",
  })
  const [loading, setLoading] = useState(false)
  const [testing, setTesting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null)

  useEffect(() => {
    loadConfig()
  }, [])

  const loadConfig = async () => {
    try {
      const currentConfig = await apiClient.getConfig()
      setConfig(currentConfig)
    } catch (error) {
      setMessage({ type: "error", text: "Failed to load API configuration" })
    }
  }

  const handleSave = async () => {
    setLoading(true)
    setMessage(null)

    try {
      const success = await apiClient.updateConfig(config)
      if (success) {
        setMessage({ type: "success", text: "API configuration saved successfully" })
      } else {
        setMessage({ type: "error", text: "Failed to save API configuration" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to save API configuration" })
    } finally {
      setLoading(false)
    }
  }

  const handleTest = async () => {
    setTesting(true)
    setMessage(null)

    try {
      const result = await apiClient.testAPIConnection()
      setMessage({
        type: result.success ? "success" : "error",
        text: result.message,
      })
    } catch (error) {
      setMessage({ type: "error", text: "API test failed" })
    } finally {
      setTesting(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          API Configuration
        </CardTitle>
        <CardDescription>Configure your preferred stock market data source</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* API Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="use-real-api">Use Real API</Label>
            <p className="text-sm text-muted-foreground">Enable real-time data from external APIs</p>
          </div>
          <Switch
            id="use-real-api"
            checked={config.useRealAPI}
            onCheckedChange={(checked) => setConfig({ ...config, useRealAPI: checked })}
          />
        </div>

        {/* API Provider Selection */}
        <div className="space-y-2">
          <Label htmlFor="api-provider">API Provider</Label>
          <Select
            value={config.apiProvider}
            onValueChange={(value: "alphavantage" | "finnhub" | "polygon") =>
              setConfig({ ...config, apiProvider: value })
            }
            disabled={!config.useRealAPI}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select API provider" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="alphavantage">Alpha Vantage</SelectItem>
              <SelectItem value="finnhub">Finnhub</SelectItem>
              <SelectItem value="polygon">Polygon.io</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* API Information */}
        <div className="space-y-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>API Provider Information:</strong>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <strong>Alpha Vantage:</strong> Free tier with 5 API calls per minute
                </li>
                <li>
                  <strong>Finnhub:</strong> Free tier with 60 API calls per minute
                </li>
                <li>
                  <strong>Polygon.io:</strong> Free tier with 5 API calls per minute
                </li>
              </ul>
            </AlertDescription>
          </Alert>

          {/* Environment Variables Info */}
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Required Environment Variables:</strong>
              <ul className="mt-2 space-y-1 text-sm font-mono">
                <li>ALPHA_VANTAGE_API_KEY - for Alpha Vantage</li>
                <li>FINNHUB_API_KEY - for Finnhub</li>
                <li>POLYGON_API_KEY - for Polygon.io</li>
                <li>USE_REAL_API=true - to enable by default</li>
                <li>API_PROVIDER=alphavantage - default provider</li>
              </ul>
            </AlertDescription>
          </Alert>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Status:</span>
          <Badge variant={config.useRealAPI ? "default" : "secondary"}>
            {config.useRealAPI ? "Real API Enabled" : "Mock Data"}
          </Badge>
          {config.useRealAPI && (
            <Badge variant="outline">{config.apiProvider.charAt(0).toUpperCase() + config.apiProvider.slice(1)}</Badge>
          )}
        </div>

        {/* Message */}
        {message && (
          <Alert variant={message.type === "error" ? "destructive" : "default"}>
            {message.type === "success" ? (
              <CheckCircle className="h-4 w-4" />
            ) : message.type === "error" ? (
              <AlertCircle className="h-4 w-4" />
            ) : (
              <Info className="h-4 w-4" />
            )}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save Configuration"}
          </Button>
          <Button variant="outline" onClick={handleTest} disabled={testing || !config.useRealAPI}>
            {testing ? "Testing..." : "Test Connection"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
