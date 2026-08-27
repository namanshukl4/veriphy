"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Fingerprint,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";

type VerificationState =
  | "ready"
  | "detecting"
  | "analyzing"
  | "verified"
  | "review";

export default function VerifyPage() {
  const router = useRouter();

  const [status, setStatus] = useState<VerificationState>("ready");

  function startVerification() {
    setStatus("detecting");
  }

  useEffect(() => {
    if (status !== "detecting") return;

    const timer = setTimeout(() => {
      setStatus("analyzing");
    }, 1800);

    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (status !== "analyzing") return;

    const timer = setTimeout(() => {
      setStatus("verified");
    }, 2200);

    return () => clearTimeout(timer);
  }, [status]);

  function resetVerification() {
    setStatus("ready");
  }
  function viewResult(){
    router.push("/verification/result");
  }

  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      {/* Header */}
      <header className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/dashboard")}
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
                Verification
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/30">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Secure session
        </div>
      </header>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        {/* Page heading */}
        <div className="mb-8">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            Identity verification
          </div>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Verify student identity
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/30">
            Capture the student&apos;s face to compare it against the institution&apos;s
            verified identity records.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Camera */}
          <div className="overflow-hidden rounded-3xl border border-white/[0.07] bg-[#080b10]">
            {/* Camera header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Camera className="h-4 w-4 text-white/40" />

                <span className="text-xs font-medium text-white/60">
                  Camera capture
                </span>
              </div>

              <span className="font-mono text-[10px] text-white/20">
                CAMERA 01
              </span>
            </div>

            {/* Camera viewport */}
            <div className="relative aspect-video overflow-hidden bg-[#05070a]">
              {/* Background grid */}
              <div className="veriphy-grid absolute inset-0 opacity-30" />

              {/* Ambient glow */}
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-3xl" />

              {/* Status */}
              <div className="absolute left-5 top-5 z-10">
                <StatusPill status={status} />
              </div>

              {/* Face guide */}
              <div className="absolute left-1/2 top-1/2 h-[68%] max-h-[390px] w-[38%] max-w-[250px] -translate-x-1/2 -translate-y-1/2">
                <div
                  className={`absolute inset-0 rounded-[48%] border transition-all duration-700 ${
                    status === "verified"
                      ? "border-emerald-400/70 shadow-[0_0_50px_rgba(53,211,153,0.12)]"
                      : status === "analyzing" || status === "detecting"
                        ? "border-blue-400/70 shadow-[0_0_50px_rgba(91,140,255,0.12)]"
                        : "border-white/20"
                  }`}
                />

                {/* Corner markers */}
                <Corner className="left-0 top-0 border-l-2 border-t-2" />
                <Corner className="right-0 top-0 border-r-2 border-t-2" />
                <Corner className="bottom-0 left-0 border-b-2 border-l-2" />
                <Corner className="bottom-0 right-0 border-b-2 border-r-2" />

                {/* Simulated face */}
                <div className="absolute left-1/2 top-1/2 h-[65%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[45%] bg-gradient-to-b from-white/[0.045] to-transparent">
                  <div className="absolute left-[25%] top-[39%] h-1.5 w-1.5 rounded-full bg-white/20" />
                  <div className="absolute right-[25%] top-[39%] h-1.5 w-1.5 rounded-full bg-white/20" />

                  <div className="absolute left-1/2 top-[53%] h-7 w-px -translate-x-1/2 bg-white/[0.06]" />

                  <div className="absolute bottom-[22%] left-1/2 h-2 w-9 -translate-x-1/2 rounded-full border-b border-white/[0.08]" />
                </div>

                {/* Scanning line */}
                {(status === "detecting" || status === "analyzing") && (
                  <div className="absolute left-0 right-0 top-1/2 h-px animate-pulse bg-blue-400/70 shadow-[0_0_20px_rgba(91,140,255,0.8)]" />
                )}
              </div>

              {/* Camera footer */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="font-mono text-[10px] text-white/20">
                  1920 × 1080 · SECURE INPUT
                </span>

                <span className="flex items-center gap-1.5 text-[10px] text-white/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  CAMERA READY
                </span>
              </div>
            </div>

            {/* Capture controls */}
            <div className="border-t border-white/[0.07] p-5">
              {status === "ready" && (
                <button
                  onClick={startVerification}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black transition-all hover:bg-white/90"
                >
                  <ScanFace className="h-4 w-4" />
                  Capture & verify identity
                </button>
              )}

              {(status === "detecting" || status === "analyzing") && (
                <div className="flex h-12 items-center justify-center gap-3 rounded-xl border border-blue-400/10 bg-blue-400/[0.04] text-sm text-blue-300">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  {status === "detecting"
                    ? "Detecting face..."
                    : "Analyzing identity..."}
                </div>
              )}

              {status === "verified" && (
  <div className="flex gap-2">
    <button
      onClick={resetVerification}
      className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-sm font-medium text-white/60 transition-all hover:bg-white/[0.06] hover:text-white"
    >
      Verify another
    </button>

    <button
      onClick={viewResult}
      className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black transition-all hover:bg-white/90"
    >
      View result
    </button>
  </div>
)}
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-6">
            {/* Verification status */}
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/25">
                Verification status
              </div>

              <div className="mt-5">
                <VerificationStatus status={status} />
              </div>
            </div>

            {/* Process */}
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/25">
                Verification pipeline
              </div>

              <div className="mt-5 space-y-4">
                <PipelineStep
                  number="01"
                  label="Face detection"
                  active={status !== "ready"}
                  completed={
                    status === "analyzing" || status === "verified"
                  }
                />

                <PipelineStep
                  number="02"
                  label="Feature extraction"
                  active={status === "analyzing" || status === "verified"}
                  completed={status === "verified"}
                />

                <PipelineStep
                  number="03"
                  label="Identity matching"
                  active={status === "verified"}
                  completed={status === "verified"}
                />

                <PipelineStep
                  number="04"
                  label="Verification decision"
                  active={status === "verified"}
                  completed={status === "verified"}
                />
              </div>
            </div>

            {/* Security notice */}
            <div className="rounded-2xl border border-blue-400/10 bg-blue-400/[0.03] p-5">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />

                <div>
                  <div className="text-xs font-medium text-blue-300">
                    Controlled verification
                  </div>

                  <p className="mt-1.5 text-[11px] leading-5 text-white/30">
                    AI results are confidence-based and intended to assist
                    authorized personnel. Low-confidence matches can be
                    escalated for manual review.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-6 flex items-center gap-2 text-[10px] text-white/20">
          <UserRound className="h-3 w-3" />
          Verification session is associated with the currently authenticated
          security officer.
        </div>
      </section>
    </main>
  );
}

function StatusPill({ status }: { status: VerificationState }) {
  const config = {
    ready: {
      label: "READY",
      color: "text-white/50",
      dot: "bg-white/30",
    },
    detecting: {
      label: "FACE DETECTED",
      color: "text-blue-300",
      dot: "bg-blue-400",
    },
    analyzing: {
      label: "ANALYZING",
      color: "text-blue-300",
      dot: "bg-blue-400",
    },
    verified: {
      label: "VERIFIED",
      color: "text-emerald-300",
      dot: "bg-emerald-400",
    },
    review: {
      label: "MANUAL REVIEW",
      color: "text-amber-300",
      dot: "bg-amber-400",
    },
  };

  const current = config[status];

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur">
      <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />

      <span
        className={`text-[10px] font-medium tracking-wider ${current.color}`}
      >
        {current.label}
      </span>
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <div
      className={`absolute h-7 w-7 border-blue-400/70 ${className}`}
    />
  );
}

function PipelineStep({
  number,
  label,
  active,
  completed,
}: {
  number: string;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-lg border text-[9px] font-mono ${
          completed
            ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-400"
            : active
              ? "border-blue-400/20 bg-blue-400/[0.06] text-blue-400"
              : "border-white/[0.07] bg-white/[0.02] text-white/20"
        }`}
      >
        {completed ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          number
        )}
      </div>

      <span
        className={`text-xs ${
          active ? "text-white/70" : "text-white/25"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function VerificationStatus({
  status,
}: {
  status: VerificationState;
}) {
  if (status === "verified") {
    return (
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.07]">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>

          <div>
            <div className="text-sm font-semibold text-emerald-300">
              Identity verified
            </div>

            <div className="mt-1 text-[10px] text-white/25">
              High confidence match
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-2xl font-semibold tracking-tight">
            Naman Shukla
          </div>

          <div className="mt-1 font-mono text-[10px] text-white/25">
            23BCE8831
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-white/30">
              Match confidence
            </span>

            <span className="text-emerald-300">
              96.8%
            </span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-[96.8%] rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" />
          </div>
        </div>
      </div>
    );
  }

  if (status === "detecting") {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-400/20 bg-blue-400/[0.06]">
          <ScanFace className="h-5 w-5 animate-pulse text-blue-400" />
        </div>

        <div>
          <div className="text-sm font-semibold text-blue-300">
            Face detected
          </div>

          <div className="mt-1 text-[10px] text-white/25">
            Preparing biometric analysis
          </div>
        </div>
      </div>
    );
  }

  if (status === "analyzing") {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-400/20 bg-blue-400/[0.06]">
          <Sparkles className="h-5 w-5 animate-pulse text-blue-400" />
        </div>

        <div>
          <div className="text-sm font-semibold text-blue-300">
            Analyzing identity
          </div>

          <div className="mt-1 text-[10px] text-white/25">
            Comparing facial features with records
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03]">
        <ScanFace className="h-5 w-5 text-white/30" />
      </div>

      <div>
        <div className="text-sm font-semibold text-white/70">
          Ready to scan
        </div>

        <div className="mt-1 text-[10px] text-white/25">
          Position the student&apos;s face inside the frame
        </div>
      </div>
    </div>
  );
}