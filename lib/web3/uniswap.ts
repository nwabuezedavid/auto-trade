import { ethers } from "ethers"
import type { Token } from "./types"

// Uniswap V2 Router ABI (simplified)
const UNISWAP_V2_ROUTER_ABI = [
  "function swapExactTokensForTokens(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)",
  "function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline) external payable returns (uint[] memory amounts)",
  "function swapExactTokensForETH(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)",
  "function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)",
]

// ERC20 ABI (simplified)
const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
  "function decimals() external view returns (uint8)",
]

export class UniswapService {
  private routerAddress: string
  private provider: ethers.BrowserProvider
  private signer: ethers.Signer

  constructor(provider: ethers.BrowserProvider, signer: ethers.Signer, routerAddress: string) {
    this.provider = provider
    this.signer = signer
    this.routerAddress = routerAddress
  }

  async getAmountOut(amountIn: string, tokenIn: Token, tokenOut: Token): Promise<string> {
    try {
      const router = new ethers.Contract(this.routerAddress, UNISWAP_V2_ROUTER_ABI, this.provider)
      const path = [tokenIn.address, tokenOut.address]
      const amountInWei = ethers.parseUnits(amountIn, tokenIn.decimals)

      const amounts = await router.getAmountsOut(amountInWei, path)
      return ethers.formatUnits(amounts[1], tokenOut.decimals)
    } catch (error) {
      console.error("[v0] Error getting amount out:", error)
      throw new Error("Failed to calculate output amount")
    }
  }

  async checkAndApprove(tokenAddress: string, amount: string, decimals: number): Promise<boolean> {
    try {
      const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, this.signer)
      const signerAddress = await this.signer.getAddress()
      const amountWei = ethers.parseUnits(amount, decimals)

      const allowance = await tokenContract.allowance(signerAddress, this.routerAddress)

      if (allowance < amountWei) {
        console.log("[v0] Approving token spend...")
        const approveTx = await tokenContract.approve(this.routerAddress, ethers.MaxUint256)
        await approveTx.wait()
        console.log("[v0] Token approved")
      }

      return true
    } catch (error) {
      console.error("[v0] Error approving token:", error)
      throw new Error("Failed to approve token")
    }
  }

  async swapTokens(
    amountIn: string,
    amountOutMin: string,
    tokenIn: Token,
    tokenOut: Token,
    slippageTolerance = 0.5,
  ): Promise<string> {
    try {
      const router = new ethers.Contract(this.routerAddress, UNISWAP_V2_ROUTER_ABI, this.signer)
      const signerAddress = await this.signer.getAddress()
      const path = [tokenIn.address, tokenOut.address]

      const amountInWei = ethers.parseUnits(amountIn, tokenIn.decimals)
      const amountOutMinWei = ethers.parseUnits(amountOutMin, tokenOut.decimals)
      const slippageMultiplier = 1 - slippageTolerance / 100
      const amountOutMinWithSlippage = (amountOutMinWei * BigInt(Math.floor(slippageMultiplier * 100))) / BigInt(100)

      const deadline = Math.floor(Date.now() / 1000) + 60 * 20 // 20 minutes

      // Check if tokenIn is WETH (native token)
      const isNativeToken = tokenIn.symbol === "WETH" || tokenIn.symbol === "ETH"

      let tx
      if (isNativeToken) {
        tx = await router.swapExactETHForTokens(amountOutMinWithSlippage, path, signerAddress, deadline, {
          value: amountInWei,
        })
      } else {
        // Approve token first
        await this.checkAndApprove(tokenIn.address, amountIn, tokenIn.decimals)

        // Check if tokenOut is WETH
        const isOutputNative = tokenOut.symbol === "WETH" || tokenOut.symbol === "ETH"

        if (isOutputNative) {
          tx = await router.swapExactTokensForETH(amountInWei, amountOutMinWithSlippage, path, signerAddress, deadline)
        } else {
          tx = await router.swapExactTokensForTokens(
            amountInWei,
            amountOutMinWithSlippage,
            path,
            signerAddress,
            deadline,
          )
        }
      }

      console.log("[v0] Swap transaction sent:", tx.hash)
      const receipt = await tx.wait()
      console.log("[v0] Swap confirmed:", receipt.hash)

      return receipt.hash
    } catch (error: any) {
      console.error("[v0] Error swapping tokens:", error)
      throw new Error(error.message || "Failed to execute swap")
    }
  }

  async getTokenBalance(tokenAddress: string, walletAddress: string): Promise<string> {
    try {
      const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, this.provider)
      const balance = await tokenContract.balanceOf(walletAddress)
      const decimals = await tokenContract.decimals()
      return ethers.formatUnits(balance, decimals)
    } catch (error) {
      console.error("[v0] Error getting token balance:", error)
      return "0"
    }
  }
}
