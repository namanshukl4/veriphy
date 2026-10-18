import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  ScanFace,
  ShieldCheck,
  Activity,
  LockKeyhole,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070a] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="veriphy-grid absolute inset-0 opacity-60" />
        <div className="veriphy-glow absolute inset-0" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
            <Fingerprint className="h-5 w-5 text-blue-400" />
          </div>

          <div>
            <div className="text-[15px] font-semibold tracking-tight">
              VERIPHY
            </div>
            <div className="text-[9px] uppercase tracking-[0.28em] text-white/35">
              Identity Systems
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-8 text-sm text-white/50 md:flex">
          <a
            href="#system"
            className="transition-colors hover:text-white"
          >
            System
          </a>
          <a
            href="#security"
            className="transition-colors hover:text-white"
          >
            Security
          </a>
          <a
            href="#workflow"
            className="transition-colors hover:text-white"
          >
            Workflow
          </a>
        </div>

        <Link
  href="/login"
  className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-all hover:border-white/20 hover:bg-white/[0.08]"
>
  Security Portal
  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
</Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-7xl flex-col items-center justify-center px-6 pb-24 pt-16 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.05] px-3.5 py-1.5 text-xs text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          AI-ASSISTED IDENTITY VERIFICATION
        </div>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]">
          Identity should be
          <br />
          <span className="bg-gradient-to-r from-white via-white to-white/45 bg-clip-text text-transparent">
            verified, not assumed.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-7 text-white/45 sm:text-lg">
          Veriphy transforms campus identity verification with AI-assisted
          facial recognition, reliable student records, and a transparent
          digital audit trail.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <button className="group flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-all hover:bg-white/90">
            Enter Security Portal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button className="h-12 rounded-full border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-white/70 transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white">
            Explore the system
          </button>
        </div>

        {/* Verification Preview */}
        <div className="relative mt-20 w-full max-w-4xl">
          <div className="absolute -inset-10 rounded-[40px] bg-blue-500/[0.06] blur-3xl" />

          <div className="glass-panel relative overflow-hidden rounded-3xl text-left shadow-2xl shadow-black/40">
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-white/70">
                  VERIFICATION SESSION
                </span>
              </div>

              <span className="font-mono text-[10px] tracking-wider text-white/25">
                SESSION #Not generated
              </span>
            </div>

            <div className="grid md:grid-cols-[1.15fr_0.85fr]">
              {/* Camera area */}
              <div className="relative aspect-[4/3] overflow-hidden border-b border-white/[0.07] bg-[#080b10] md:border-b-0 md:border-r">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.08] via-transparent to-emerald-500/[0.04]" />

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 backdrop-blur">
                  <ScanFace className="h-3.5 w-3.5 text-blue-400" />
                  <span className="text-[10px] uppercase tracking-wider text-white/50">
                    Face detection active
                  </span>
                </div>

                {/* Face scanning frame */}
                <div className="absolute left-1/2 top-1/2 h-52 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[48%] border border-blue-400/30">
                  <div className="absolute -left-px -top-px h-7 w-7 rounded-tl-2xl border-l-2 border-t-2 border-blue-400" />
                  <div className="absolute -right-px -top-px h-7 w-7 rounded-tr-2xl border-r-2 border-t-2 border-blue-400" />
                  <div className="absolute -bottom-px -left-px h-7 w-7 rounded-bl-2xl border-b-2 border-l-2 border-blue-400" />
                  <div className="absolute -bottom-px -right-px h-7 w-7 rounded-br-2xl border-b-2 border-r-2 border-blue-400" />

                  <div className="absolute left-1/2 top-1/2 h-20 w-16 -translate-x-1/2 -translate-y-1/2 rounded-[45%] bg-gradient-to-b from-white/[0.08] to-transparent" />

                  <div className="absolute left-0 right-0 top-1/2 h-px bg-blue-400/50 shadow-[0_0_18px_rgba(91,140,255,0.8)]" />
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-white/25">
                    CAMERA 01
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    READY
                  </span>
                </div>
              </div>

              {/* Verification information */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Identity result
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.08]">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </div>

                    <div>
                      <div className="text-sm font-medium text-emerald-300">
                        Identity verified
                      </div>
                      <div className="mt-0.5 text-xs text-white/30">
                        High confidence match
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-2xl font-semibold tracking-tight">
                      No student selected
                    </div>
                    <div className="mt-1 font-mono text-xs text-white/35">
                      —
                    </div>
                  </div>

                  <div className="mt-7">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs text-white/35">
                        Match confidence
                      </span>
                      <span className="font-mono text-xs text-white/70">
                        Not available
                      </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full w-[Not available] rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" />
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                    <div className="text-[10px] text-white/30">
                      Face quality
                    </div>
                    <div className="mt-1 text-xs font-medium text-white/80">
                      Excellent
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                    <div className="text-[10px] text-white/30">
                      Record status
                    </div>
                    <div className="mt-1 text-xs font-medium text-emerald-300">
                      Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System capabilities */}
      <section
        id="system"
        className="relative z-10 border-t border-white/[0.06]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-xl">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Built for real campus operations
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              More than facial recognition.
            </h2>

            <p className="mt-5 leading-7 text-white/40">
              Veriphy connects AI-powered identity verification with student
              records, case management, and a complete audit trail.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
            <Feature
              icon={ScanFace}
              title="AI Verification"
              description="Analyze facial features and generate a confidence-based identity match."
            />

            <Feature
              icon={ShieldCheck}
              title="Transparent Decisions"
              description="Every verification is recorded with its result, confidence, timestamp, and context."
            />

            <Feature
              icon={LockKeyhole}
              title="Controlled Access"
              description="Role-based access keeps sensitive student information visible only to authorized personnel."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-white/25 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>VERIPHY Â· SMART STUDENT IDENTITY VERIFICATION</div>

          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
            System architecture preview
          </div>
        </div>
      </footer>
    </main>
  );
}

function Feature({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-[#080b10] p-7 transition-colors hover:bg-[#0b0f15]">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035]">
        <Icon className="h-4.5 w-4.5 text-blue-400" />
      </div>

      <h3 className="mt-6 text-sm font-semibold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-white/35">
        {description}
      </p>
    </div>
  );
}
