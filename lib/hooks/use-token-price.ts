"use client"

import { useState, useEffect } from "react"
import type { TokenPrice, Token } from "@/lib/web3/types"

// Mock price data generator for demonstration
function generateMockPrice(token: Token, basePrice: number): TokenPrice {
  const randomChange = (Math.random() - 0.5) * 10
  const randomVolume = Math.random() * 1000000

  return {
    token,
    priceUSD: basePrice + (Math.random() - 0.5) * basePrice * 0.02,
    priceChange24h: randomChange,
    volume24h: randomVolume,
    lastUpdated: Date.now(),
  }
}

export function useTokenPrice(token: Token | null, refreshInterval = 5000) {
  const [price, setPrice] = useState<TokenPrice | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!token) {
      setPrice(null)
      return
    }

    setIsLoading(true)

    // Base prices for common tokens
    const basePrices: Record<string, number> = {
      WETH: 3500,
      USDC: 1,
      USDT: 1,
      DAI: 1,
      UNI: 12,
      LINK: 15,
    }

    const fetchPrice = () => {
      try {
        const basePrice = basePrices[token.symbol] || 100
        const mockPrice = generateMockPrice(token, basePrice)
        setPrice(mockPrice)
        setError(null)
      } catch (err: any) {
        setError(err.message || "Failed to fetch price")
        console.error("[v0] Price fetch error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPrice()
    const interval = setInterval(fetchPrice, refreshInterval)

    return () => clearInterval(interval)
  }, [token, refreshInterval])

  return { price, isLoading, error }
}
