"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Fingerprint, ShieldCheck, UserRound, AlertTriangle, XCircle } from "lucide-react";

type Result = {
  verification_id: number;
  decision: "verified" | "match_candidate" | "manual_review" | "no_match";
  similarity_score: number;
  threshold: number;
  query_detection_score: number;
  second_best_similarity: number | null;
  score_is_probability: false;
  student: {
    id: number;
    registration_number: string;
    name: string;
    email: string;
    department: string;
    year: number;
  } | null;
  message: string;
};

export default function VerificationResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("veriphy_latest_face_result");
    if (!stored) return;
    try {
      setResult(JSON.parse(stored) as Result);
    } catch {
      sessionStorage.removeItem("veriphy_latest_face_result");
    }
  }, []);

  const isCandidate = result?.decision === "verified" || result?.decision === "match_candidate";
  const isReview = result?.decision === "manual_review";
  const percent = result ? Math.max(0, Math.min(100, result.similarity_score * 100)) : 0;

  return (
    <main className="min-h-screen bg-[#05070a] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex items-center justify-between border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-3">
            <Fingerprint className="h-8 w-8 text-blue-400" />
            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[9px] uppercase tracking-[0.22em] text-white/35">Actual verification result</div>
            </div>
          </div>
          <button onClick={() => router.push("/verify")} className="flex items-center gap-2 text-xs text-white/50 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        </header>

        {!result ? (
          <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <AlertTriangle className="h-8 w-8 text-amber-400" />
            <h1 className="mt-4 text-2xl font-semibold">No verification result found</h1>
            <p className="mt-3 text-sm text-white/50">Run a new verification capture first. This page no longer invents a result.</p>
            <button onClick={() => router.push("/verify")} className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black">Start verification</button>
          </section>
        ) : (
          <>
            <div className="mb-7">
              <div className="text-xs uppercase tracking-[0.18em] text-blue-400">Verification complete</div>
              <h1 className="mt-2 text-3xl font-semibold">
                {isCandidate ? "Student verified" : isReview ? "Manual review required" : "Student not verified"}
              </h1>
              <p className="mt-3 text-sm leading-6 text-white/50">{isCandidate ? "Identity verification passed. The verification record was saved automatically." : isReview ? "The match is ambiguous and requires officer review. Create a review case to record your decision." : "No enrolled student met the configured similarity threshold. You can create a review case if further investigation is required."}</p>
            </div>

            <section className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                {isCandidate ? <ShieldCheck className="h-6 w-6 text-emerald-400" /> : isReview ? <AlertTriangle className="h-6 w-6 text-amber-400" /> : <XCircle className="h-6 w-6 text-red-400" />}
                <div>
                  <div className="text-sm font-semibold">{isCandidate ? "Verified" : isReview ? "Uncertain match" : "No match"}</div>
                  <div className="mt-1 text-xs text-white/40">Verification record #{result.verification_id}</div>
                </div>
              </div>

              {result.student ? (
                <div className="mt-7 flex items-start gap-4 border-t border-white/[0.08] pt-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04]"><UserRound className="h-7 w-7 text-white/35" /></div>
                  <div>
                    <h2 className="text-xl font-semibold">{result.student.name}</h2>
                    <p className="mt-1 text-xs text-white/45">{result.student.registration_number}</p>
                    <p className="mt-2 text-xs text-white/45">{result.student.department} · Year {result.student.year}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-7 border-t border-white/[0.08] pt-6 text-sm text-white/50">No student candidate is being presented as a match.</p>
              )}

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <div className="text-xs text-white/45">Cosine similarity</div>
                  <div className="mt-2 text-3xl font-semibold tabular-nums">{result.similarity_score.toFixed(5)}</div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-blue-400" style={{ width: `${percent}%` }} />
                  </div>
                  <p className="mt-3 text-[11px] leading-5 text-white/35">Raw similarity score, not a calibrated probability.</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <div className="text-xs text-white/45">Configured threshold</div>
                  <div className="mt-2 text-3xl font-semibold tabular-nums">{result.threshold.toFixed(3)}</div>
                  <p className="mt-3 text-[11px] leading-5 text-white/35">Provisional setting; must be evaluated on representative test samples.</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <div className="text-xs text-white/45">Query face detection score</div>
                  <div className="mt-2 text-2xl font-semibold tabular-nums">{result.query_detection_score.toFixed(5)}</div>
                  <p className="mt-2 text-[11px] text-white/35">Face detector score, separate from identity similarity.</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5">
                  <div className="text-xs text-white/45">Second-best student similarity</div>
                  <div className="mt-2 text-2xl font-semibold tabular-nums">{result.second_best_similarity === null ? "N/A" : result.second_best_similarity.toFixed(5)}</div>
                  <p className="mt-2 text-[11px] text-white/35">Used with the ambiguity margin when multiple students are enrolled.</p>
                </div>
              </div>
            </section>

            <div className="mt-6 flex flex-wrap gap-3">
              {result.decision !== "verified" && (
                <button
                  onClick={() => router.push(`/cases/new?verification_id=${result.verification_id}`)}
                  className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-black"
                >
                  Create review case
                </button>
              )}
              <button onClick={() => router.push("/verify")} className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black">Verify another participant</button>
              <button onClick={() => router.push("/dashboard")} className="rounded-xl border border-white/10 px-5 py-3 text-sm text-white/65 hover:text-white">Return to dashboard</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}



