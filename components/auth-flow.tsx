"use client"

import { useState } from "react"
import { Wallet } from "lucide-react"
import { LoginForm } from "@/components/login-form"
import { OtpForm } from "@/components/otp-form"
import { LoanLimit } from "@/components/loan-limit"
import { DepositError } from "@/components/deposit-error"

type Step = "login" | "otp" | "loan" | "error"

export function AuthFlow() {
  const [step, setStep] = useState<Step>("login")
  const [phone, setPhone] = useState("")

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <Wallet className="size-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              FastLoan <span className="text-primary">MoMo</span>
            </p>
            <p className="text-xs text-muted-foreground">Instant mobile money loans</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {step === "login" && (
            <LoginForm
              onContinue={(p) => {
                setPhone(p)
                setStep("otp")
              }}
            />
          )}

          {step === "otp" && (
            <OtpForm
              phone={phone}
              onBack={() => setStep("login")}
              onVerified={() => setStep("loan")}
            />
          )}

          {step === "loan" && <LoanLimit onContinue={() => setStep("error")} />}

          {step === "error" && <DepositError onRetry={() => setStep("login")} />}
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground text-pretty">
          By continuing you agree to our{" "}
          <a href="#" className="underline-offset-4 hover:underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="#" className="underline-offset-4 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </main>
  )
}
