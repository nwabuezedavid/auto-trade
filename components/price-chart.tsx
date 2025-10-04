"use client"

import { usePriceHistory } from "@/lib/hooks/use-price-history"
import type { Token } from "@/lib/web3/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { useState } from "react"
import { Loader2 } from "lucide-react"

interface PriceChartProps {
  token: Token | null
}

export function PriceChart({ token }: PriceChartProps) {
  const [timeframe, setTimeframe] = useState<"1H" | "24H" | "7D" | "30D">("24H")
  const { history, isLoading } = usePriceHistory(token, timeframe)

  const timeframes: Array<"1H" | "24H" | "7D" | "30D"> = ["1H", "24H", "7D", "30D"]

  const formatXAxis = (timestamp: number) => {
    const date = new Date(timestamp)
    if (timeframe === "1H") {
      return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    } else if (timeframe === "24H") {
      return date.toLocaleTimeString("en-US", { hour: "2-digit" })
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">
          {token ? `${token.symbol} Price Chart` : "Select a token"}
        </CardTitle>
        <div className="flex gap-1">
          {timeframes.map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? "default" : "ghost"}
              size="sm"
              onClick={() => setTimeframe(tf)}
              className="h-8 px-3"
            >
              {tf}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        {!token ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">
            Select a token to view price chart
          </div>
        ) : isLoading ? (
          <div className="h-[300px] flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={history}>
              <XAxis
                dataKey="timestamp"
                tickFormatter={formatXAxis}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                tickFormatter={(value) => `$${value.toFixed(2)}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelFormatter={(timestamp) => new Date(timestamp).toLocaleString()}
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
              />
              <Line type="monotone" dataKey="price" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
