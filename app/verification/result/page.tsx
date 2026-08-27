"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  FileText,
  Fingerprint,
  ShieldCheck,
  UserRound,
} from "lucide-react";

export default function VerificationResultPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      {/* Header */}
      <header className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/verify")}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/40 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <Fingerprint className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[8px] uppercase tracking-[0.25em] text-white/30">
                Verification Result
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/30">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Verified session
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        {/* Heading */}
        <div className="mb-8">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
            Verification complete
          </div>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Identity successfully verified
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/30">
            The captured face matched a verified student record with high
            confidence.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.65fr]">
          {/* Main result */}
          <div className="overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02]">
            {/* Verification banner */}
            <div className="border-b border-emerald-400/10 bg-emerald-400/[0.035] p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.08]">
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                </div>

                <div>
                  <div className="text-sm font-semibold text-emerald-300">
                    Identity verified
                  </div>

                  <div className="mt-1 text-xs text-white/30">
                    High confidence biometric match
                  </div>
                </div>
              </div>
            </div>

            {/* Student */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row">
                {/* Avatar */}
                <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.07] to-white/[0.015]">
                  <UserRound className="h-12 w-12 text-white/15" />
                </div>

                {/* Information */}
                <div className="flex-1">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/25">
                    Matched student
                  </div>

                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    Naman Shukla
                  </h2>

                  <div className="mt-1 font-mono text-xs text-white/30">
                    23BCE8831
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
                    <Info
                      label="Program"
                      value="B.Tech CSE"
                    />

                    <Info
                      label="Year"
                      value="4th Year"
                    />

                    <Info
                      label="Department"
                      value="CSE"
                    />

                    <Info
                      label="Student status"
                      value="Active"
                    />

                    <Info
                      label="Record source"
                      value="Student Database"
                    />

                    <Info
                      label="Verification"
                      value="Successful"
                    />
                  </div>
                </div>
              </div>

              {/* Confidence */}
              <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-white/60">
                      Match confidence
                    </div>

                    <div className="mt-1 text-[10px] text-white/25">
                      Similarity between captured face and enrolled identity
                    </div>
                  </div>

                  <div className="text-2xl font-semibold text-emerald-300">
                    96.8%
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full w-[96.8%] rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" />
                </div>

                <div className="mt-3 flex justify-between text-[9px] uppercase tracking-wider text-white/20">
                  <span>Low confidence</span>
                  <span>Review threshold</span>
                  <span>High confidence</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => router.push("/cases/new")}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/90"
                >
                  <FileText className="h-4 w-4" />
                  Create verification case
                </button>

                <button
                  onClick={() => router.push("/dashboard")}
                  className="flex h-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 text-sm font-medium text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  Return to dashboard
                </button>
              </div>
            </div>
          </div>

          {/* Session details */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/25">
                Verification session
              </div>

              <div className="mt-5 space-y-4">
                <SessionRow
                  icon={Fingerprint}
                  label="Session ID"
                  value="SV-2026-00482"
                />

                <SessionRow
                  icon={Clock3}
                  label="Timestamp"
                  value="16 Aug 2026 · 09:42"
                />

                <SessionRow
                  icon={UserRound}
                  label="Officer"
                  value="Security Officer"
                />

                <SessionRow
                  icon={ShieldCheck}
                  label="Decision"
                  value="Verified"
                  success
                />
              </div>
            </div>

            <div className="rounded-3xl border border-blue-400/10 bg-blue-400/[0.03] p-6">
              <ShieldCheck className="h-5 w-5 text-blue-400" />

              <h3 className="mt-4 text-sm font-semibold">
                Verification integrity
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/30">
                This result can be attached to a verification case to create a
                traceable record of the identity check.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-white/20">
        {label}
      </div>

      <div className="mt-1 text-xs text-white/65">
        {value}
      </div>
    </div>
  );
}

function SessionRow({
  icon: Icon,
  label,
  value,
  success = false,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  success?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.025]">
        <Icon
          className={`h-3.5 w-3.5 ${
            success ? "text-emerald-400" : "text-white/30"
          }`}
        />
      </div>

      <div className="min-w-0">
        <div className="text-[9px] uppercase tracking-wider text-white/20">
          {label}
        </div>

        <div
          className={`mt-0.5 truncate text-xs ${
            success ? "text-emerald-300" : "text-white/60"
          }`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}