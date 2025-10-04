export interface Token {
  address: string
  symbol: string
  name: string
  decimals: number
  logoURI?: string
}

export interface TokenPrice {
  token: Token
  priceUSD: number
  priceChange24h: number
  volume24h: number
  lastUpdated: number
}

export interface Trade {
  id: string
  timestamp: number
  type: "buy" | "sell"
  tokenIn: Token
  tokenOut: Token
  amountIn: string
  amountOut: string
  priceUSD: number
  txHash: string
  status: "pending" | "success" | "failed"
}

export interface BotStrategy {
  id: string
  name: string
  type: "ai" | "technical" | "manual"
  isActive: boolean
  parameters: {
    buyThreshold?: number
    sellThreshold?: number
    stopLoss?: number
    takeProfit?: number
    maxTradeAmount?: number
  }
  performance: {
    totalTrades: number
    winRate: number
    totalProfitUSD: number
  }
}

export interface AIModel {
  id: string
  name: string
  accuracy: number
  lastTrained: number
  predictions: {
    token: string
    direction: "up" | "down"
    confidence: number
    timeframe: string
  }[]
}
