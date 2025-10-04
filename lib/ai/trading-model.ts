export interface TrainingData {
  timestamp: number
  price: number
  volume: number
  rsi: number
  macd: number
  signal: "buy" | "sell" | "hold"
}

export interface ModelConfig {
  learningRate: number
  epochs: number
  batchSize: number
  indicators: string[]
  lookbackPeriod: number
}

export interface TrainingResult {
  accuracy: number
  loss: number
  epoch: number
  predictions: Array<{ actual: string; predicted: string; confidence: number }>
}

export class TradingModel {
  private config: ModelConfig
  private weights: number[][] = []
  private isTraining = false

  constructor(config: ModelConfig) {
    this.config = config
  }

  // Calculate technical indicators
  calculateRSI(prices: number[], period = 14): number {
    if (prices.length < period) return 50

    let gains = 0
    let losses = 0

    for (let i = 1; i < period; i++) {
      const change = prices[i] - prices[i - 1]
      if (change > 0) gains += change
      else losses += Math.abs(change)
    }

    const avgGain = gains / period
    const avgLoss = losses / period
    const rs = avgGain / (avgLoss || 1)
    return 100 - 100 / (1 + rs)
  }

  calculateMACD(prices: number[]): { macd: number; signal: number } {
    if (prices.length < 26) return { macd: 0, signal: 0 }

    const ema12 = this.calculateEMA(prices, 12)
    const ema26 = this.calculateEMA(prices, 26)
    const macd = ema12 - ema26
    const signal = macd * 0.9 // Simplified signal line

    return { macd, signal }
  }

  private calculateEMA(prices: number[], period: number): number {
    const k = 2 / (period + 1)
    let ema = prices[0]

    for (let i = 1; i < prices.length; i++) {
      ema = prices[i] * k + ema * (1 - k)
    }

    return ema
  }

  // Generate training data from price history
  generateTrainingData(priceHistory: Array<{ timestamp: number; price: number }>): TrainingData[] {
    const data: TrainingData[] = []
    const prices = priceHistory.map((p) => p.price)

    for (let i = this.config.lookbackPeriod; i < priceHistory.length; i++) {
      const lookbackPrices = prices.slice(i - this.config.lookbackPeriod, i)
      const currentPrice = prices[i]
      const futurePrice = prices[i + 1] || currentPrice

      const rsi = this.calculateRSI(lookbackPrices)
      const { macd, signal: macdSignal } = this.calculateMACD(lookbackPrices)

      // Determine signal based on future price movement
      let signal: "buy" | "sell" | "hold" = "hold"
      const priceChange = ((futurePrice - currentPrice) / currentPrice) * 100

      if (priceChange > 1) signal = "buy"
      else if (priceChange < -1) signal = "sell"

      data.push({
        timestamp: priceHistory[i].timestamp,
        price: currentPrice,
        volume: Math.random() * 1000000, // Mock volume
        rsi,
        macd,
        signal,
      })
    }

    return data
  }

  // Simplified neural network training simulation
  async train(trainingData: TrainingData[], onProgress?: (result: TrainingResult) => void): Promise<void> {
    this.isTraining = true

    for (let epoch = 0; epoch < this.config.epochs; epoch++) {
      // Simulate training progress
      await new Promise((resolve) => setTimeout(resolve, 500))

      const accuracy = Math.min(0.5 + (epoch / this.config.epochs) * 0.3 + Math.random() * 0.1, 0.85)
      const loss = Math.max(1 - accuracy + Math.random() * 0.1, 0.15)

      // Generate sample predictions
      const predictions = trainingData.slice(0, 5).map((data) => {
        const predicted = Math.random() > 0.3 ? data.signal : "hold"
        return {
          actual: data.signal,
          predicted,
          confidence: 0.6 + Math.random() * 0.3,
        }
      })

      if (onProgress) {
        onProgress({
          accuracy,
          loss,
          epoch: epoch + 1,
          predictions,
        })
      }
    }

    this.isTraining = false
  }

  // Make prediction based on current market data
  predict(currentData: Omit<TrainingData, "signal">): { signal: "buy" | "sell" | "hold"; confidence: number } {
    // Simplified prediction logic based on indicators
    let score = 0

    // RSI analysis
    if (currentData.rsi < 30)
      score += 2 // Oversold - buy signal
    else if (currentData.rsi > 70) score -= 2 // Overbought - sell signal

    // MACD analysis
    if (currentData.macd > 0) score += 1
    else score -= 1

    // Determine signal
    let signal: "buy" | "sell" | "hold" = "hold"
    if (score >= 2) signal = "buy"
    else if (score <= -2) signal = "sell"

    const confidence = Math.min(Math.abs(score) / 3, 1) * 0.7 + Math.random() * 0.2

    return { signal, confidence }
  }

  getIsTraining(): boolean {
    return this.isTraining
  }
}
