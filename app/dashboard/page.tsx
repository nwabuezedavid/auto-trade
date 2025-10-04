"use client"

import { useState } from "react"
import type { Token } from "@/lib/web3/types"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { TokenSelector } from "@/components/token-selector"
import { PriceChart } from "@/components/price-chart"
import { MarketStats } from "@/components/market-stats"
import { Bot, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useWallet } from "@/lib/web3/wallet-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function DashboardPage() {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)
  const { account } = useWallet()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Trading Dashboard</h1>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {!account && (
          <Alert className="mb-6">
            <AlertDescription>
              Connect your wallet to start trading and monitoring prices in real-time.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Market Overview</h2>
              <p className="text-muted-foreground">Real-time price monitoring and analysis</p>
            </div>
            <TokenSelector selectedToken={selectedToken} onSelectToken={setSelectedToken} />
          </div>

          <MarketStats token={selectedToken} />

          <PriceChart token={selectedToken} />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button asChild className="w-full" disabled={!account || !selectedToken}>
                  <Link href="/dashboard/trade">Start Trading</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/portfolio">View Portfolio</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/train">Train AI Bot</Link>
                </Button>
              </div>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-4">Bot Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Strategies:</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Trades:</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Win Rate:</span>
                  <span className="font-medium">--</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
