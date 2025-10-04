"use client"

import type { TrainingResult } from "@/lib/ai/trading-model"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle } from "lucide-react"

interface TrainingProgressProps {
  result: TrainingResult | null
  totalEpochs: number
}

export function TrainingProgress({ result, totalEpochs }: TrainingProgressProps) {
  if (!result) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Training Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Start training to see progress</p>
        </CardContent>
      </Card>
    )
  }

  const progress = (result.epoch / totalEpochs) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle>Training Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>
              Epoch {result.epoch} / {totalEpochs}
            </span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <Progress value={progress} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Accuracy</p>
            <p className="text-2xl font-bold text-green-500">{(result.accuracy * 100).toFixed(1)}%</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Loss</p>
            <p className="text-2xl font-bold text-orange-500">{result.loss.toFixed(4)}</p>
          </div>
        </div>

        {result.predictions.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Recent Predictions</p>
            <div className="space-y-2">
              {result.predictions.map((pred, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm p-2 rounded bg-muted">
                  <div className="flex items-center gap-2">
                    {pred.actual === pred.predicted ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    <span>
                      {pred.actual} → {pred.predicted}
                    </span>
                  </div>
                  <span className="text-muted-foreground">{(pred.confidence * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
