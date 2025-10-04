"use client"

import { useState } from "react"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { TrainingConfig } from "@/components/training-config"
import { TrainingProgress } from "@/components/training-progress"
import { TradingModel, type ModelConfig, type TrainingResult } from "@/lib/ai/trading-model"
import { Bot, ArrowLeft, Play, Save, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function TrainPage() {
  const [config, setConfig] = useState<ModelConfig>({
    learningRate: 0.01,
    epochs: 20,
    batchSize: 32,
    indicators: ["rsi", "macd"],
    lookbackPeriod: 30,
  })

  const [isTraining, setIsTraining] = useState(false)
  const [trainingResult, setTrainingResult] = useState<TrainingResult | null>(null)
  const [modelSaved, setModelSaved] = useState(false)

  const handleStartTraining = async () => {
    setIsTraining(true)
    setModelSaved(false)
    setTrainingResult(null)

    const model = new TradingModel(config)

    // Generate mock historical data
    const mockHistory = Array.from({ length: 200 }, (_, i) => ({
      timestamp: Date.now() - (200 - i) * 3600000,
      price: 3500 + Math.sin(i / 10) * 200 + Math.random() * 100,
    }))

    const trainingData = model.generateTrainingData(mockHistory)

    await model.train(trainingData, (result) => {
      setTrainingResult(result)
    })

    setIsTraining(false)
  }

  const handleSaveModel = () => {
    // In a real app, this would save to a database
    localStorage.setItem("tradingModel", JSON.stringify(config))
    setModelSaved(true)
    setTimeout(() => setModelSaved(false), 3000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">AI Training</h1>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Train Your Trading Bot</h2>
            <p className="text-muted-foreground">
              Configure and train an AI model to predict market movements and automate trading
            </p>
          </div>

          {modelSaved && (
            <Alert>
              <AlertDescription>Model configuration saved successfully!</AlertDescription>
            </Alert>
          )}

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <TrainingConfig config={config} onConfigChange={setConfig} />

              <Card>
                <CardHeader>
                  <CardTitle>Training Data</CardTitle>
                  <CardDescription>Historical price data will be used for training</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Data Points:</span>
                    <span className="font-medium">~200 samples</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Timeframe:</span>
                    <span className="font-medium">Last 30 days</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Features:</span>
                    <span className="font-medium">{config.indicators.length} indicators</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <TrainingProgress result={trainingResult} totalEpochs={config.epochs} />

              <Card>
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button onClick={handleStartTraining} disabled={isTraining} className="w-full" size="lg">
                    {isTraining ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Training...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Start Training
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={handleSaveModel}
                    disabled={isTraining || !trainingResult}
                    variant="outline"
                    className="w-full bg-transparent"
                    size="lg"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Model
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>1. Configure model parameters and select technical indicators</p>
                  <p>2. Train the model on historical price data</p>
                  <p>3. Model learns patterns and correlations</p>
                  <p>4. Use trained model to predict future price movements</p>
                  <p>5. Enable automated trading based on predictions</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
