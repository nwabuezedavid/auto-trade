"use client"

import { useState } from "react"
import type { Token } from "@/lib/web3/types"
import { COMMON_TOKENS } from "@/lib/web3/constants"
import { useWallet } from "@/lib/web3/wallet-provider"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ChevronDown, Search } from "lucide-react"

interface TokenSelectorProps {
  selectedToken: Token | null
  onSelectToken: (token: Token) => void
}

export function TokenSelector({ selectedToken, onSelectToken }: TokenSelectorProps) {
  const { chainId } = useWallet()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const tokens = chainId ? COMMON_TOKENS[chainId] || [] : []
  const filteredTokens = tokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(search.toLowerCase()) ||
      token.name.toLowerCase().includes(search.toLowerCase()),
  )

  const handleSelect = (token: Token) => {
    onSelectToken(token)
    setOpen(false)
    setSearch("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 min-w-[140px] bg-transparent">
          {selectedToken ? (
            <>
              <span className="font-semibold">{selectedToken.symbol}</span>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </>
          ) : (
            <>
              <span>Select Token</span>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Select a token</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or symbol"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto space-y-1">
            {filteredTokens.length > 0 ? (
              filteredTokens.map((token) => (
                <button
                  key={token.address}
                  onClick={() => handleSelect(token)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">{token.symbol}</span>
                    <span className="text-xs text-muted-foreground">{token.name}</span>
                  </div>
                </button>
              ))
            ) : (
              <p className="text-center text-sm text-muted-foreground py-8">No tokens found</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
