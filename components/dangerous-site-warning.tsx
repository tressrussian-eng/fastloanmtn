"use client"

import { useState } from "react"

export function DangerousSiteWarning() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <main className="flex min-h-screen w-full justify-center bg-[#a52714] px-6 py-16 text-white sm:px-10 md:py-24">
      <div className="w-full max-w-2xl">
        {/* Octagon "X" icon */}
        <div aria-hidden="true" className="mb-10">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.05 2h9.9L24 9.05v5.9L16.95 22h-9.9L0 14.95v-5.9L7.05 2Z"
              fill="#ffffff"
            />
            <path
              d="M9 9l6 6M15 9l-6 6"
              stroke="#a52714"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-normal leading-tight text-balance sm:text-4xl">Dangerous site</h1>

        <p className="mt-6 text-base leading-relaxed text-white/95 sm:text-lg">
          Attackers on the site that you tried visiting might trick you into installing software or revealing things
          like your passwords, phone or credit card numbers. Chrome strongly recommends going back to safety.{" "}
          <a href="#" className="underline underline-offset-2 hover:text-white">
            Learn more about this warning
          </a>
        </p>

        {/* Enhanced protection tip */}
        <div className="mt-8 flex items-start gap-3 rounded-3xl bg-[#f6d9d5] px-6 py-4 text-[#3c1512]">
          <svg
            aria-hidden="true"
            className="mt-0.5 shrink-0"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 21h6M12 3a6 6 0 0 0-3.6 10.8c.5.4.9 1 1 1.7l.1.5h5l.1-.5c.1-.7.5-1.3 1-1.7A6 6 0 0 0 12 3Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-sm leading-relaxed sm:text-base">
            <a href="#" className="underline underline-offset-2">
              Turn on enhanced protection
            </a>{" "}
            to get Chrome&apos;s highest level of security
          </p>
        </div>

        {/* Details expansion (same screen, like real Chrome) */}
        {showDetails && (
          <p className="mt-8 text-sm leading-relaxed text-white/90 sm:text-base">
            Google Safe Browsing recently detected phishing on this site. Phishing sites pretend to be other websites
            to trick you.{" "}
            <a href="#" className="underline underline-offset-2 hover:text-white">
              You can visit this unsafe site
            </a>
            , before going back to safety. Or, if you understand that this site may be dangerous, you may continue to it.
          </p>
        )}

        {/* Actions */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            className="rounded-full border border-white px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            {showDetails ? "Hide details" : "Details"}
          </button>
          <button
            type="button"
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-[#1a73e8] transition-colors hover:bg-white/90"
          >
            Back to safety
          </button>
        </div>
      </div>
    </main>
  )
}
