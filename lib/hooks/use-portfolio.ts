"use client"

import { useState, useEffect } from "react"
import { useWallet } from "@/lib/web3/wallet-provider"

export interface PortfolioHolding {
  token: string
  symbol: string
  balance: string
  valueUSD: number
  priceUSD: number
  change24h: number
}

export interface PortfolioStats {
  totalValueUSD: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  totalTrades: number
  winRate: number
}

export function usePortfolio() {
  const { account } = useWallet()
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([])
  const [stats, setStats] = useState<PortfolioStats>({
    totalValueUSD: 0,
    totalProfitLoss: 0,
    totalProfitLossPercent: 0,
    totalTrades: 0,
    winRate: 0,
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!account) {
      setHoldings([])
      return
    }

    setIsLoading(true)

    // Generate mock portfolio data
    const mockHoldings: PortfolioHolding[] = [
      {
        token: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
        symbol: "WETH",
        balance: "2.5",
        priceUSD: 3500,
        valueUSD: 8750,
        change24h: 2.5,
      },
      {
        token: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        symbol: "USDC",
        balance: "5000",
        priceUSD: 1,
        valueUSD: 5000,
        change24h: 0.1,
      },
      {
        token: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
        symbol: "UNI",
        balance: "150",
        priceUSD: 12,
        valueUSD: 1800,
        change24h: -1.2,
      },
    ]

    const totalValue = mockHoldings.reduce((sum, h) => sum + h.valueUSD, 0)
    const mockStats: PortfolioStats = {
      totalValueUSD: totalValue,
      totalProfitLoss: 1250.5,
      totalProfitLossPercent: 8.7,
      totalTrades: 24,
      winRate: 62.5,
    }

    setTimeout(() => {
      setHoldings(mockHoldings)
      setStats(mockStats)
      setIsLoading(false)
    }, 500)
  }, [account])

  return { holdings, stats, isLoading }
}
