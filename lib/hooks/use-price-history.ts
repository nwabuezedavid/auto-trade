"use client"

import { useState, useEffect } from "react"
import type { Token } from "@/lib/web3/types"

export interface PricePoint {
  timestamp: number
  price: number
}

export function usePriceHistory(token: Token | null, timeframe: "1H" | "24H" | "7D" | "30D" = "24H") {
  const [history, setHistory] = useState<PricePoint[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!token) {
      setHistory([])
      return
    }

    setIsLoading(true)

    // Generate mock historical data
    const generateHistory = () => {
      const points: PricePoint[] = []
      const now = Date.now()
      const intervals: Record<string, { count: number; step: number }> = {
        "1H": { count: 60, step: 60 * 1000 },
        "24H": { count: 24, step: 60 * 60 * 1000 },
        "7D": { count: 7, step: 24 * 60 * 60 * 1000 },
        "30D": { count: 30, step: 24 * 60 * 60 * 1000 },
      }

      const { count, step } = intervals[timeframe]
      const basePrices: Record<string, number> = {
        WETH: 3500,
        USDC: 1,
        USDT: 1,
        DAI: 1,
      }

      let basePrice = basePrices[token.symbol] || 100

      for (let i = count; i >= 0; i--) {
        const timestamp = now - i * step
        const volatility = 0.02
        const change = (Math.random() - 0.5) * basePrice * volatility
        basePrice = Math.max(basePrice + change, basePrice * 0.8)

        points.push({
          timestamp,
          price: basePrice,
        })
      }

      return points
    }

    setTimeout(() => {
      setHistory(generateHistory())
      setIsLoading(false)
    }, 500)
  }, [token, timeframe])

  return { history, isLoading }
}
