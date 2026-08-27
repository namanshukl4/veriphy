"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Fingerprint,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { FormEvent, useState } from "react";

export default function NewCasePage() {
  const router = useRouter();

  const [reason, setReason] = useState("ID card not presented");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#05070a] text-white">
        <header className="flex h-20 items-center border-b border-white/[0.07] px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <Fingerprint className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[8px] uppercase tracking-[0.25em] text-white/30">
                Case Management
              </div>
            </div>
          </div>
        </header>

        <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6">
          <div className="w-full max-w-lg text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.07]">
              <CheckCircle2 className="h-7 w-7 text-emerald-400" />
            </div>

            <div className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
              Case created
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight">
              Verification record created.
            </h1>

            <p className="mt-3 text-sm leading-6 text-white/30">
              The identity verification has been securely recorded and can
              now be reviewed by authorized personnel.
            </p>

            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/30">
                  Case ID
                </span>

                <span className="font-mono text-xs text-white/70">
                  SV-2026-00182
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-white/30">
                  Student
                </span>

                <span className="text-xs text-white/70">
                  Naman Shukla
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-white/30">
                  Verification
                </span>

                <span className="text-xs text-emerald-300">
                  Verified · 96.8%
                </span>
              </div>
            </div>

            <button
              onClick={() => router.push("/dashboard")}
              className="mt-6 h-11 w-full rounded-xl bg-white text-sm font-semibold text-black transition-colors hover:bg-white/90"
            >
              Return to dashboard
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      <header className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/verification/result")}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/40 hover:text-white"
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
                Case Management
              </div>
            </div>
          </div>
        </div>

        <span className="text-xs text-white/25">
          New verification case
        </span>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div className="mb-8">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            Case creation
          </div>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Record verification event
          </h1>

          <p className="mt-2 text-sm text-white/30">
            Add the operational context associated with this identity
            verification.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          {/* Student summary */}
          <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6">
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/25">
              Verified student
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04]">
                <UserRound className="h-6 w-6 text-white/20" />
              </div>

              <div>
                <div className="text-sm font-semibold">
                  Naman Shukla
                </div>

                <div className="mt-1 font-mono text-[10px] text-white/25">
                  22BCE1234
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.03] p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />

                <span className="text-xs font-medium text-emerald-300">
                  Identity verified
                </span>
              </div>

              <div className="mt-3 text-2xl font-semibold">
                96.8%
              </div>

              <div className="mt-1 text-[10px] text-white/25">
                Match confidence
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03]">
                <FileText className="h-4 w-4 text-blue-400" />
              </div>

              <div>
                <h2 className="text-sm font-semibold">
                  Verification details
                </h2>

                <p className="mt-1 text-[10px] text-white/25">
                  Information recorded with this case
                </p>
              </div>
            </div>

            <div className="mt-8">
              <label className="text-xs font-medium text-white/50">
                Reason for verification
              </label>

              <select
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-white/[0.08] bg-[#080b10] px-4 text-sm text-white outline-none focus:border-blue-400/40"
              >
                <option>ID card not presented</option>
                <option>ID card lost</option>
                <option>ID card reported missing</option>
                <option>Identity clarification</option>
                <option>Suspicious identity claim</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mt-6">
              <label className="text-xs font-medium text-white/50">
                Officer notes
              </label>

              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Add any relevant context..."
                rows={5}
                className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-[#080b10] p-4 text-sm text-white outline-none placeholder:text-white/20 focus:border-blue-400/40"
              />
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-400/10 bg-blue-400/[0.03] p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />

              <p className="text-[10px] leading-5 text-white/30">
                Creating this case records the verification result and
                associated operational context for authorized administrative
                review.
              </p>
            </div>

            <button
              type="submit"
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black transition-colors hover:bg-white/90"
            >
              Create verification case
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}