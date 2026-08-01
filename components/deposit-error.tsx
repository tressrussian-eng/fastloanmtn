"use client"

import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

type DepositErrorProps = {
  onRetry: () => void
}

export function DepositError({ onRetry }: DepositErrorProps) {
  return (
    <div className="flex flex-col items-center gap-5 py-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-9" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-balance">Deposit required</h1>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          To activate your loan, please deposit at least{" "}
          <span className="font-semibold text-foreground">E 80 SZL</span> to your MTN MoMo account,
          then try again.
        </p>
      </div>

      <div className="w-full rounded-2xl border border-border bg-secondary p-4 text-left text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Minimum deposit</span>
          <span className="font-bold tabular-nums">E 80 SZL</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-muted-foreground">Deposit to</span>
          <span className="font-semibold">MTN MoMo</span>
        </div>
      </div>

      <Button
        type="button"
        onClick={onRetry}
        className="h-12 w-full rounded-xl bg-primary text-base font-semibold text-primary-foreground hover:bg-primary/90"
      >
        Try again
      </Button>
    </div>
  )
}
