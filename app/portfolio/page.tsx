"use client"

import { WalletConnectButton } from "@/components/wallet-connect-button"
import { PortfolioOverview } from "@/components/portfolio-overview"
import { TradeHistoryTable } from "@/components/trade-history-table"
import { Bot, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useWallet } from "@/lib/web3/wallet-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function PortfolioPage() {
  const { account } = useWallet()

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
              <h1 className="text-xl font-bold">Portfolio</h1>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {!account ? (
            <Alert>
              <AlertDescription>Connect your wallet to view your portfolio and trade history</AlertDescription>
            </Alert>
          ) : (
            <>
              <div>
                <h2 className="text-2xl font-bold">Your Portfolio</h2>
                <p className="text-muted-foreground">Track your holdings and trading performance</p>
              </div>

              <PortfolioOverview />

              <TradeHistoryTable />
            </>
          )}
        </div>
      </main>
    </div>
  )
}
