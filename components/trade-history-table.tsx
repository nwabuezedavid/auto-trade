"use client"

import { useTradeHistory } from "@/lib/hooks/use-trade-history"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

export function TradeHistoryTable() {
  const { trades, isLoading } = useTradeHistory()

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Trade History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (trades.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Trade History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">No trades yet</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trade History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trades.map((trade) => (
            <div key={trade.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="flex items-center gap-4 flex-1">
                <Badge variant={trade.type === "buy" ? "default" : "secondary"} className="uppercase">
                  {trade.type}
                </Badge>
                <div className="flex-1">
                  <p className="font-semibold">
                    {trade.amountIn} {trade.tokenIn.symbol} → {trade.amountOut} {trade.tokenOut.symbol}
                  </p>
                  <p className="text-sm text-muted-foreground">{new Date(trade.timestamp).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-semibold font-mono">${trade.priceUSD.toLocaleString()}</p>
                  <Badge variant={trade.status === "success" ? "default" : "destructive"} className="text-xs">
                    {trade.status}
                  </Badge>
                </div>
                <a
                  href={`https://etherscan.io/tx/${trade.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
