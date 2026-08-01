"use client"

import { useState } from "react"
import { Loader2, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

type LoanLimitProps = {
  onContinue: () => void
}

const MIN_AMOUNT = 500
const MAX_AMOUNT = 7800
const MIN_MONTHS = 1
const MAX_MONTHS = 12
const INTEREST_RATE = 0.09

function formatSzl(value: number) {
  return `E ${value.toLocaleString("en-US")}`
}

export function LoanLimit({ onContinue }: LoanLimitProps) {
  const [amount, setAmount] = useState(MAX_AMOUNT)
  const [months, setMonths] = useState(6)
  const [loading, setLoading] = useState(false)

  const interest = Math.round(amount * INTEREST_RATE)
  const total = amount + interest
  const monthly = Math.round(total / months)

  const amountPct = ((amount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100
  const monthsPct = ((months - MIN_MONTHS) / (MAX_MONTHS - MIN_MONTHS)) * 100

  function handleContinue() {
    setLoading(true)
    setTimeout(() => {
      onContinue()
    }, 3000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <div className="flex w-fit items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
          <TrendingUp className="size-3.5" aria-hidden="true" />
          Approved
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-balance">Your loan limit</h1>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          You qualify for up to{" "}
          <span className="font-semibold text-foreground">{formatSzl(MAX_AMOUNT)} SZL</span>. Choose
          how much you need.
        </p>
      </div>

      {/* Selected amount display */}
      <div className="rounded-2xl bg-secondary p-5 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Loan amount
        </p>
        <p className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums">
          {formatSzl(amount)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">SZL</p>
      </div>

      {/* Amount slider */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <label htmlFor="amount" className="font-medium">
            Amount
          </label>
          <span className="tabular-nums text-muted-foreground">{formatSzl(amount)}</span>
        </div>
        <input
          id="amount"
          type="range"
          min={MIN_AMOUNT}
          max={MAX_AMOUNT}
          step={100}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="loan-range"
          style={{ ["--pct" as string]: `${amountPct}%` }}
          aria-label="Loan amount"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{formatSzl(MIN_AMOUNT)}</span>
          <span>{formatSzl(MAX_AMOUNT)}</span>
        </div>
      </div>

      {/* Period slider */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <label htmlFor="months" className="font-medium">
            Repayment period
          </label>
          <span className="tabular-nums text-muted-foreground">
            {months} {months === 1 ? "month" : "months"}
          </span>
        </div>
        <input
          id="months"
          type="range"
          min={MIN_MONTHS}
          max={MAX_MONTHS}
          step={1}
          value={months}
          onChange={(e) => setMonths(Number(e.target.value))}
          className="loan-range"
          style={{ ["--pct" as string]: `${monthsPct}%` }}
          aria-label="Repayment period in months"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{MIN_MONTHS} month</span>
          <span>{MAX_MONTHS} months</span>
        </div>
      </div>

      {/* Summary */}
      <dl className="flex flex-col gap-2 rounded-2xl border border-border p-4 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Interest rate</dt>
          <dd className="font-semibold tabular-nums">9%</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Interest amount</dt>
          <dd className="font-semibold tabular-nums">{formatSzl(interest)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Monthly payment</dt>
          <dd className="font-semibold tabular-nums">{formatSzl(monthly)}</dd>
        </div>
        <div className="mt-1 flex items-center justify-between border-t border-border pt-2">
          <dt className="font-medium">Total repayable</dt>
          <dd className="text-base font-extrabold tabular-nums">{formatSzl(total)}</dd>
        </div>
      </dl>

      <Button
        type="button"
        onClick={handleContinue}
        disabled={loading}
        className="h-12 rounded-xl bg-primary text-base font-semibold text-primary-foreground hover:bg-primary/90"
      >
        Continue
      </Button>

      {loading && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 px-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Processing loan application"
        >
          <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-3xl bg-card p-8 text-center shadow-xl">
            <Loader2 className="size-10 animate-spin text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold">Processing your loan</p>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                Please wait while we prepare your disbursement…
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
