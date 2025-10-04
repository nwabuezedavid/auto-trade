"use client"

import { useState } from "react"
import type { Token } from "@/lib/web3/types"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { TradePanel } from "@/components/trade-panel"
import { MarketStats } from "@/components/market-stats"
import { TokenSelector } from "@/components/token-selector"
import { Bot, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TradePage() {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)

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
              <h1 className="text-xl font-bold">Trade</h1>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">DEX Trading</h2>
              <p className="text-muted-foreground">Swap tokens on Uniswap</p>
            </div>
            <TokenSelector selectedToken={selectedToken} onSelectToken={setSelectedToken} />
          </div>

          <MarketStats token={selectedToken} />

          <div className="grid lg:grid-cols-2 gap-6">
            <TradePanel />

            <div className="space-y-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold mb-4">Trading Tips</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Always check slippage tolerance before swapping</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Higher slippage may be needed for volatile tokens</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Approve token spending before first swap</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Gas fees vary based on network congestion</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-semibold mb-4">AI Bot Trading</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Enable AI-powered automated trading based on trained models and strategies.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/train">Configure AI Bot</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
