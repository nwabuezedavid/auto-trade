import { WalletConnectButton } from "@/components/wallet-connect-button"
import { Bot, TrendingUp, Brain, Activity, Wallet } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">AI Trading Bot</h1>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/portfolio">Portfolio</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/train">Train AI</Link>
              </Button>
            </nav>
            <WalletConnectButton />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold text-balance">AI-Powered Blockchain Trading</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Train your own AI trading bot with machine learning, execute trades on DEX platforms, and monitor your
              portfolio in real-time.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="gap-2">
              <Link href="/dashboard">
                <Activity className="h-5 w-5" />
                Launch Dashboard
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent">
              <Link href="/train">
                <Brain className="h-5 w-5" />
                Train Bot
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Connect Wallet</h3>
              <p className="text-sm text-muted-foreground">
                Securely connect your Web3 wallet to start trading on any blockchain network
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg">Real-time Trading</h3>
              <p className="text-sm text-muted-foreground">
                Execute trades on DEX platforms with live price monitoring and instant execution
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card space-y-2">
              <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto">
                <Brain className="h-6 w-6 text-chart-3" />
              </div>
              <h3 className="font-semibold text-lg">AI Training</h3>
              <p className="text-sm text-muted-foreground">
                Train custom ML models on historical data for intelligent trading decisions
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Built with Next.js, ethers.js, and AI/ML. Trade responsibly.</p>
        </div>
      </footer>
    </div>
  )
}
