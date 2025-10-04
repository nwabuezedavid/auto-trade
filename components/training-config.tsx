"use client"
import type { ModelConfig } from "@/lib/ai/trading-model"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"

interface TrainingConfigProps {
  config: ModelConfig
  onConfigChange: (config: ModelConfig) => void
}

const AVAILABLE_INDICATORS = [
  { id: "rsi", label: "RSI (Relative Strength Index)" },
  { id: "macd", label: "MACD (Moving Average Convergence Divergence)" },
  { id: "ema", label: "EMA (Exponential Moving Average)" },
  { id: "volume", label: "Volume Analysis" },
]

export function TrainingConfig({ config, onConfigChange }: TrainingConfigProps) {
  const updateConfig = (updates: Partial<ModelConfig>) => {
    onConfigChange({ ...config, ...updates })
  }

  const toggleIndicator = (indicator: string) => {
    const indicators = config.indicators.includes(indicator)
      ? config.indicators.filter((i) => i !== indicator)
      : [...config.indicators, indicator]
    updateConfig({ indicators })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Model Configuration</CardTitle>
        <CardDescription>Configure your AI trading model parameters</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Learning Rate: {config.learningRate}</Label>
          <Slider
            value={[config.learningRate]}
            onValueChange={(value) => updateConfig({ learningRate: value[0] })}
            min={0.001}
            max={0.1}
            step={0.001}
          />
          <p className="text-xs text-muted-foreground">Controls how quickly the model learns from data</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="epochs">Epochs</Label>
          <Input
            id="epochs"
            type="number"
            value={config.epochs}
            onChange={(e) => updateConfig({ epochs: Number.parseInt(e.target.value) })}
            min={1}
            max={100}
          />
          <p className="text-xs text-muted-foreground">Number of times to iterate over the training data</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="batchSize">Batch Size</Label>
          <Input
            id="batchSize"
            type="number"
            value={config.batchSize}
            onChange={(e) => updateConfig({ batchSize: Number.parseInt(e.target.value) })}
            min={8}
            max={128}
            step={8}
          />
          <p className="text-xs text-muted-foreground">Number of samples processed before updating the model</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lookback">Lookback Period</Label>
          <Input
            id="lookback"
            type="number"
            value={config.lookbackPeriod}
            onChange={(e) => updateConfig({ lookbackPeriod: Number.parseInt(e.target.value) })}
            min={10}
            max={100}
          />
          <p className="text-xs text-muted-foreground">Number of historical data points to consider</p>
        </div>

        <div className="space-y-3">
          <Label>Technical Indicators</Label>
          {AVAILABLE_INDICATORS.map((indicator) => (
            <div key={indicator.id} className="flex items-center space-x-2">
              <Checkbox
                id={indicator.id}
                checked={config.indicators.includes(indicator.id)}
                onCheckedChange={() => toggleIndicator(indicator.id)}
              />
              <label
                htmlFor={indicator.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {indicator.label}
              </label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
