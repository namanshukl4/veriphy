"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Fingerprint,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";


const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setError("");

  if (!email || !password) {
    setError("Please enter your security credentials.");
    return;
  }

  try {
    const response = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.detail || "Authentication failed.");
      return;
    }

    localStorage.setItem("veriphy_access_token", data.access_token);

    router.push("/dashboard");
  } catch {
    setError(
      "Unable to connect to the Veriphy server. Please try again.",
    );
  }
}

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05070a] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="veriphy-grid absolute inset-0 opacity-60" />
        <div className="veriphy-glow absolute inset-0" />
      </div>

      {/* Top branding */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-10">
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

        <div className="hidden items-center gap-2 text-xs text-white/30 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Secure connection
        </div>
      </header>

      {/* Login area */}
      <section className="relative z-10 flex min-h-[calc(100vh-90px)] items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md">
          {/* Heading */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-400/[0.06]">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
            </div>

            <div className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Security Portal
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
              Welcome back.
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/35">
              Authenticate to access the Veriphy identity verification
              platform.
            </p>
          </div>

          {/* Login card */}
          <div className="glass-panel rounded-3xl p-6 shadow-2xl shadow-black/40 sm:p-8">
            <form onSubmit={handleLogin} className="space-y-5">
          {/* Security Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-medium text-white/50"
            >
            Security Email
            </label>

          <div className="relative">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your security email"
              className="h-12 w-full rounded-xl border border-white/[0.08] bg-black/20 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/20 focus:border-blue-400/40 focus:bg-white/[0.04]"
            />
          </div>
        </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-medium text-white/50"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />

                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-white/[0.08] bg-black/20 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/20 focus:border-blue-400/40 focus:bg-white/[0.04]"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-400/15 bg-red-400/[0.05] px-4 py-3 text-xs text-red-300">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black transition-all hover:bg-white/90"
              >
                Authenticate
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.14em] text-white/20">
              <LockKeyhole className="h-3 w-3" />
              Protected security environment
            </div>
          </div>

          {/* Demo information */}
          <div className="mt-5 text-center text-[11px] leading-5 text-white/20">
            Review environment Â· Authentication is currently simulated
          </div>
        </div>
      </section>
    </main>
  );
}