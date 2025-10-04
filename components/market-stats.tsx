"use client"

import { useTokenPrice } from "@/lib/hooks/use-token-price"
import type { Token } from "@/lib/web3/types"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Activity } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface MarketStatsProps {
  token: Token | null
}

export function MarketStats({ token }: MarketStatsProps) {
  const { price, isLoading } = useTokenPrice(token)

  if (!token) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Select a token</div>
              <div className="text-2xl font-bold">--</div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (isLoading || !price) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-4 w-20 mb-2" />
              <Skeleton className="h-8 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const isPositive = price.priceChange24h >= 0

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <DollarSign className="h-4 w-4" />
            Current Price
          </div>
          <div className="text-2xl font-bold font-mono">
            ${price.priceUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            24h Change
          </div>
          <div className={`text-2xl font-bold font-mono ${isPositive ? "text-green-500" : "text-red-500"}`}>
            {isPositive ? "+" : ""}
            {price.priceChange24h.toFixed(2)}%
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Activity className="h-4 w-4" />
            24h Volume
          </div>
          <div className="text-2xl font-bold font-mono">${(price.volume24h / 1000000).toFixed(2)}M</div>
        </CardContent>
      </Card>
    </div>
  )
}
