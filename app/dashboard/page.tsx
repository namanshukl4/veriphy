"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bell,
  Fingerprint,
  ScanFace,
  ShieldCheck,
  Users,
} from "lucide-react";


const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
type Verification = {
  id: number;
  student_id: number | null;
  registration_number: string | null;
  student_name: string | null;
  decision: string;
  confidence_score: number | null;
  created_at: string;
};
export default function DashboardPage() {
  const [verifications, setVerifications] = useState<Verification[]>([]);
  const [verificationError, setVerificationError] = useState("");
  const today = new Date().toDateString();

  const todaysVerifications = verifications.filter(
    (verification) =>
      new Date(verification.created_at).toDateString() === today,
  ).length;

  const identityMatches = verifications.filter(
    (verification) =>
      verification.decision.toLowerCase() === "verified",
  ).length;

  const studentsVerified = new Set(
    verifications
      .filter(
        (verification) =>
          verification.decision.toLowerCase() === "verified" &&
          verification.student_id !== null,
      )
      .map((verification) => verification.student_id),
  ).size;

  useEffect(() => {
    async function loadVerifications() {
      const token = localStorage.getItem("veriphy_access_token");

      if (!token) {
        setVerificationError("Authentication required.");
        return;
      }

      try {
        const response = await fetch(`${API}/verification/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setVerificationError(data.detail || "Unable to load verification records.");
          return;
        }

        setVerifications(data);
      } catch {
        setVerificationError("Unable to connect to the Veriphy server.");
      }
    }

    loadVerifications();
  }, []);


  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/[0.07] bg-[#07090d] lg:block">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <Fingerprint className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[8px] uppercase tracking-[0.25em] text-white/30">
                Security
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            <NavItem
              icon={Activity}
              label="Overview"
              active
            />

            <NavItem
              icon={ScanFace}
              label="Verify Student"
              href="/verify"
            />

            <NavItem
              icon={Users}
              label="Students"
              href="/students/register"
            />

            <NavItem
              icon={ShieldCheck}
              label="Verification Cases"
              href="/cases"
            />
          </nav>

          {/* System status */}
          <div className="border-t border-white/[0.07] p-4">
            <div className="rounded-xl border border-emerald-400/10 bg-emerald-400/[0.03] p-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-emerald-300">
                  Systems operational
                </span>
              </div>

              <div className="mt-2 text-[10px] text-white/25">
                All verification services are running normally.
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 lg:px-8">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-white/25">
              Security operations
            </div>

            <h1 className="mt-1 text-lg font-semibold">
              Good evening, Security Officer.
            </h1>
          </div>

          <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/50 transition-colors hover:text-white">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-400" />
          </button>
        </header>

        {/* Dashboard */}
        <section className="p-6 lg:p-8">
          {/* Welcome */}
          <div className="mb-8">
            <div className="text-xs text-blue-400">
              Identity verification platform
            </div>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Verification overview
            </h2>

            <p className="mt-2 text-sm text-white/30">
              Monitor campus identity verification activity and system status.
            </p>
          </div>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Today's verifications",
                value: todaysVerifications.toString(),
                change: "Today",
                icon: ScanFace,
              },
              {
                label: "Identity matches",
                value: identityMatches.toString(),
                change: "Verified",
                icon: ShieldCheck,
              },
              {
                label: "Students verified",
                value: studentsVerified.toString(),
                change: "Unique students",
                icon: Users,
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03]">
                      <Icon className="h-4 w-4 text-blue-400" />
                    </div>

                    <span className="text-[10px] text-emerald-400">
                      {stat.change}
                    </span>
                  </div>

                  <div className="mt-6 text-3xl font-semibold tracking-tight">
                    {stat.value}
                  </div>

                  <div className="mt-1 text-xs text-white/30">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verification CTA */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-blue-400/10 bg-gradient-to-br from-blue-500/[0.08] to-transparent p-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                  <ScanFace className="h-4 w-4" />
                  Ready for verification
                </div>

                <h3 className="mt-3 text-xl font-semibold">
                  Verify a student&apos;s identity
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-6 text-white/35">
                  Capture a student&apos;s face and compare it against the
                  institution&apos;s verified identity records.
                </p>
              </div>

              <Link
                href="/verify"
  className="flex h-11 shrink-0 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/90"
>
            Start verification
            </Link>
            </div>
          </div>

          {/* Recent activity */}
          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold">
                  Recent verifications
                </h3>

                <p className="mt-1 text-[11px] text-white/25">
                  Latest identity verification activity
                </p>
              </div>

              <span className="text-[10px] text-white/25">
                LIVE
              </span>
            </div>

            <div className="divide-y divide-white/[0.05]">
              {verificationError ? (
                <div className="px-5 py-6 text-xs text-red-300">
                  {verificationError}
                </div>
              ) : verifications.length === 0 ? (
                <div className="px-5 py-6 text-xs text-white/30">
                  No verification records found.
                </div>
              ) : (
                verifications.map((verification) => (
                  <VerificationRow
                    key={verification.id}
                    registration={verification.registration_number ?? "N/A"}
                    name={verification.student_name ?? "Unknown student"}
                    confidence={
                      verification.confidence_score !== null
                        ? `${(verification.confidence_score * 100).toFixed(1)}%`
                        : "N/A"
                    }
                    time={new Date(verification.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    status={
                      verification.decision.toLowerCase() === "verified"
                        ? "Verified"
                        : "Review"
                    }
                  />
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function NavItem({
  icon: Icon,
  label,
  active = false,
  href,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  href?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => { if (href) window.location.href = href; }}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
        active
          ? "bg-white/[0.07] text-white"
          : "text-white/35 hover:bg-white/[0.04] hover:text-white/70"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function VerificationRow({
  registration,
  name,
  confidence,
  time,
  status,
}: {
  registration: string;
  name: string;
  confidence: string;
  time: string;
  status: "Verified" | "Review";
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.07] bg-white/[0.03]">
          <Fingerprint className="h-4 w-4 text-white/40" />
        </div>

        <div>
          <div className="text-xs font-medium">{name}</div>
          <div className="mt-1 font-mono text-[10px] text-white/25">
            {registration}
          </div>
        </div>
      </div>

      <div className="hidden text-right sm:block">
        <div className="text-xs text-white/60">{confidence}</div>
        <div className="mt-1 text-[10px] text-white/25">
          confidence
        </div>
      </div>

      <div className="text-right">
        <div
          className={`text-[10px] font-medium ${
            status === "Verified"
              ? "text-emerald-400"
              : "text-amber-400"
          }`}
        >
          {status}
        </div>

        <div className="mt-1 text-[10px] text-white/20">
          {time}
        </div>
      </div>
    </div>
  );
}

