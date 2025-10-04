"use client"

import { useState, useEffect } from "react"
import type { Token } from "@/lib/web3/types"
import { useWallet } from "@/lib/web3/wallet-provider"
import { UniswapService } from "@/lib/web3/uniswap"
import { UNISWAP_V2_ROUTER } from "@/lib/web3/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TokenSelector } from "@/components/token-selector"
import { ArrowDownUp, Settings, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Slider } from "@/components/ui/slider"

export function TradePanel() {
  const { account, provider, signer } = useWallet()
  const [tokenIn, setTokenIn] = useState<Token | null>(null)
  const [tokenOut, setTokenOut] = useState<Token | null>(null)
  const [amountIn, setAmountIn] = useState("")
  const [amountOut, setAmountOut] = useState("")
  const [slippage, setSlippage] = useState(0.5)
  const [isCalculating, setIsCalculating] = useState(false)
  const [isSwapping, setIsSwapping] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Calculate output amount when input changes
  useEffect(() => {
    if (!tokenIn || !tokenOut || !amountIn || !provider || !signer) {
      setAmountOut("")
      return
    }

    const calculateOutput = async () => {
      setIsCalculating(true)
      setError(null)

      try {
        const uniswap = new UniswapService(provider, signer, UNISWAP_V2_ROUTER)
        const output = await uniswap.getAmountOut(amountIn, tokenIn, tokenOut)
        setAmountOut(output)
      } catch (err: any) {
        console.error("[v0] Calculation error:", err)
        setAmountOut("")
      } finally {
        setIsCalculating(false)
      }
    }

    const debounce = setTimeout(calculateOutput, 500)
    return () => clearTimeout(debounce)
  }, [amountIn, tokenIn, tokenOut, provider, signer])

  const handleSwap = async () => {
    if (!tokenIn || !tokenOut || !amountIn || !amountOut || !provider || !signer) {
      setError("Please fill in all fields")
      return
    }

    setIsSwapping(true)
    setError(null)
    setSuccess(null)

    try {
      const uniswap = new UniswapService(provider, signer, UNISWAP_V2_ROUTER)
      const txHash = await uniswap.swapTokens(amountIn, amountOut, tokenIn, tokenOut, slippage)
      setSuccess(`Swap successful! Transaction: ${txHash.slice(0, 10)}...`)
      setAmountIn("")
      setAmountOut("")
    } catch (err: any) {
      setError(err.message || "Swap failed")
    } finally {
      setIsSwapping(false)
    }
  }

  const handleFlipTokens = () => {
    setTokenIn(tokenOut)
    setTokenOut(tokenIn)
    setAmountIn(amountOut)
    setAmountOut("")
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>Swap Tokens</CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Swap Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Slippage Tolerance: {slippage}%</Label>
                <Slider
                  value={[slippage]}
                  onValueChange={(value) => setSlippage(value[0])}
                  min={0.1}
                  max={5}
                  step={0.1}
                />
                <p className="text-xs text-muted-foreground">
                  Your transaction will revert if the price changes unfavorably by more than this percentage.
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="space-y-4">
        {!account && (
          <Alert>
            <AlertDescription>Connect your wallet to start trading</AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label>From</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="0.0"
              value={amountIn}
              onChange={(e) => setAmountIn(e.target.value)}
              disabled={!account}
              className="flex-1"
            />
            <TokenSelector selectedToken={tokenIn} onSelectToken={setTokenIn} />
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFlipTokens}
            disabled={!tokenIn || !tokenOut}
            className="rounded-full"
          >
            <ArrowDownUp className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-2">
          <Label>To</Label>
          <div className="flex gap-2">
            <Input type="number" placeholder="0.0" value={amountOut} disabled className="flex-1" />
            <TokenSelector selectedToken={tokenOut} onSelectToken={setTokenOut} />
          </div>
          {isCalculating && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Loader2 className="h-3 w-3 animate-spin" />
              Calculating...
            </p>
          )}
        </div>

        {tokenIn && tokenOut && amountOut && (
          <div className="p-3 rounded-lg bg-muted space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Rate:</span>
              <span className="font-medium">
                1 {tokenIn.symbol} = {(Number.parseFloat(amountOut) / Number.parseFloat(amountIn || "1")).toFixed(6)}{" "}
                {tokenOut.symbol}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Slippage:</span>
              <span className="font-medium">{slippage}%</span>
            </div>
          </div>
        )}

        <Button
          onClick={handleSwap}
          disabled={!account || !tokenIn || !tokenOut || !amountIn || !amountOut || isSwapping || isCalculating}
          className="w-full"
          size="lg"
        >
          {isSwapping ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Swapping...
            </>
          ) : (
            "Swap"
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
