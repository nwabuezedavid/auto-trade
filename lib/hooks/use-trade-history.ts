"use client"

import { useState, useEffect } from "react"
import { useWallet } from "@/lib/web3/wallet-provider"
import type { Trade } from "@/lib/web3/types"

export function useTradeHistory() {
  const { account } = useWallet()
  const [trades, setTrades] = useState<Trade[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!account) {
      setTrades([])
      return
    }

    setIsLoading(true)

    // Generate mock trade history
    const mockTrades: Trade[] = [
      {
        id: "1",
        timestamp: Date.now() - 3600000,
        type: "buy",
        tokenIn: { address: "0x...", symbol: "USDC", name: "USD Coin", decimals: 6 },
        tokenOut: { address: "0x...", symbol: "WETH", name: "Wrapped Ether", decimals: 18 },
        amountIn: "3500",
        amountOut: "1.0",
        priceUSD: 3500,
        txHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
        status: "success",
      },
      {
        id: "2",
        timestamp: Date.now() - 7200000,
        type: "sell",
        tokenIn: { address: "0x...", symbol: "UNI", name: "Uniswap", decimals: 18 },
        tokenOut: { address: "0x...", symbol: "USDC", name: "USD Coin", decimals: 6 },
        amountIn: "50",
        amountOut: "600",
        priceUSD: 12,
        txHash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
        status: "success",
      },
      {
        id: "3",
        timestamp: Date.now() - 10800000,
        type: "buy",
        tokenIn: { address: "0x...", symbol: "USDC", name: "USD Coin", decimals: 6 },
        tokenOut: { address: "0x...", symbol: "UNI", name: "Uniswap", decimals: 18 },
        amountIn: "1200",
        amountOut: "100",
        priceUSD: 12,
        txHash: "0x7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456",
        status: "success",
      },
      {
        id: "4",
        timestamp: Date.now() - 14400000,
        type: "buy",
        tokenIn: { address: "0x...", symbol: "USDC", name: "USD Coin", decimals: 6 },
        tokenOut: { address: "0x...", symbol: "WETH", name: "Wrapped Ether", decimals: 18 },
        amountIn: "5250",
        amountOut: "1.5",
        priceUSD: 3500,
        txHash: "0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234",
        status: "success",
      },
    ]

    setTimeout(() => {
      setTrades(mockTrades)
      setIsLoading(false)
    }, 500)
  }, [account])

  return { trades, isLoading }
}
