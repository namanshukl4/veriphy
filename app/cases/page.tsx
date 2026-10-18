"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const THRESHOLD = 0.65;

type CaseItem = {
  id: number;
  verification_id: number;
  status: string;
  notes: string | null;
  created_at: string;
};

type Verification = {
  id: number;
  student_id: number | null;
  registration_number: string | null;
  student_name: string | null;
  decision: string;
  confidence_score: number | null;
  created_at: string;
};

function formatTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Time unavailable" : date.toLocaleString();
}

function VerificationCard({
  verification,
  savedCase,
  onCreateCase,
}: {
  verification: Verification;
  savedCase?: CaseItem;
  onCreateCase: (id: number) => void;
}) {
  const score = verification.confidence_score;
  const isVerified =
    verification.decision === "verified" &&
    score !== null &&
    score >= THRESHOLD;

  const isSavedVerified = savedCase?.status?.toLowerCase() === "verified";
  const verified = isVerified || isSavedVerified;
  const needsReview = !verified;
  const decisionLabel = verified
    ? "Verified"
    : verification.decision === "no_match"
      ? "Not found"
      : verification.decision === "manual_review"
        ? "Manual review required"
        : "Under review";

  return (
    <article className="grid gap-3 border-b border-white/10 p-5 last:border-b-0 sm:grid-cols-5">
      <div>
        <div className="text-xs text-white/40">Verification #{verification.id}</div>
        {savedCase && <div className="mt-1 text-xs text-white/40">Case #{savedCase.id}</div>}
      </div>

      <div>
        <div className="text-xs text-white/40">Student</div>
        <div className="mt-1 text-sm">{verification.student_name || "Unknown / not enrolled"}</div>
        <div className="text-xs text-white/40">
          {verification.registration_number || "No registration number"}
        </div>
      </div>

      <div>
        <div className="text-xs text-white/40">Cosine similarity</div>
        <div className="mt-1 text-sm">
          {score == null ? "N/A" : `${(score * 100).toFixed(2)}%`}
        </div>
        <div className="mt-1 text-xs text-white/40">Threshold: 65%</div>
      </div>

      <div>
        <div className="text-xs text-white/40">Verification time</div>
        <div className="mt-1 text-sm">{formatTime(verification.created_at)}</div>
      </div>

      <div>
        <div className="text-xs text-white/40">Status</div>
        <div className={`mt-1 text-sm ${verified ? "text-emerald-300" : "text-amber-300"}`}>
          {decisionLabel}
        </div>
        <div className="mt-1 text-xs text-white/40">
          Original decision: {verification.decision}
        </div>
        {savedCase?.notes && (
          <p className="mt-2 text-xs leading-5 text-white/50">{savedCase.notes}</p>
        )}
        {needsReview && !savedCase && (
          <button
            onClick={() => onCreateCase(verification.id)}
            className="mt-3 rounded-lg border border-white/20 px-3 py-2 text-xs hover:bg-white/10"
          >
            Create review case
          </button>
        )}
      </div>
    </article>
  );
}

export default function CasesPage() {
  const router = useRouter();
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [verifications, setVerifications] = useState<Verification[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const token = localStorage.getItem("veriphy_access_token");

      if (!token) {
        setError("Please log in to view verification cases.");
        setLoading(false);
        return;
      }

      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [caseResponse, verificationResponse] = await Promise.all([
          fetch(`${API}/cases/`, { headers }),
          fetch(`${API}/verification/`, { headers }),
        ]);

        const caseData = await caseResponse.json();
        const verificationData = await verificationResponse.json();

        if (!caseResponse.ok) {
          throw new Error(caseData.detail || "Unable to load cases.");
        }
        if (!verificationResponse.ok) {
          throw new Error(verificationData.detail || "Unable to load verifications.");
        }

        setCases(Array.isArray(caseData) ? caseData : []);
        setVerifications(Array.isArray(verificationData) ? verificationData : []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load records.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const caseByVerificationId = new Map(
    cases.map((item) => [item.verification_id, item])
  );

  const verifiedRecords = verifications.filter((v) => {
    const savedCase = caseByVerificationId.get(v.id);
    return (
      (v.decision === "verified" &&
        v.confidence_score !== null &&
        v.confidence_score >= THRESHOLD) ||
      savedCase?.status?.toLowerCase() === "verified"
    );
  });

  const reviewRecords = verifications.filter(
    (v) => !verifiedRecords.some((verified) => verified.id === v.id)
  );

  return (
    <main className="min-h-screen bg-[#05070a] p-6 text-white sm:p-10">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => router.push("/dashboard")}
          className="mb-6 text-sm text-white/50"
        >
          ← Dashboard
        </button>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Verification cases</h1>
            <p className="mt-2 text-sm text-white/45">
              Saved verification history and cases requiring officer review.
            </p>
          </div>
          <button
            onClick={() => router.push("/verify")}
            className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black"
          >
            New verification
          </button>
        </div>

        {error && (
          <p className="mt-6 rounded-xl border border-red-400/20 p-4 text-sm text-red-300">
            {error}
          </p>
        )}

        {loading ? (
          <p className="mt-8 text-sm text-white/50">Loading saved records...</p>
        ) : (
          <>
            <section className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <div className="border-b border-white/10 p-5">
                <h2 className="font-semibold text-emerald-300">
                  Verified students ({verifiedRecords.length})
                </h2>
              </div>
              {verifiedRecords.length === 0 ? (
                <p className="p-5 text-sm text-white/40">No verified records meet the current 65% threshold.</p>
              ) : (
                verifiedRecords.map((v) => (
                  <VerificationCard
                    key={v.id}
                    verification={v}
                    savedCase={caseByVerificationId.get(v.id)}
                    onCreateCase={(id) => router.push(`/cases/new?verification_id=${id}`)}
                  />
                ))
              )}
            </section>

            <section className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <div className="border-b border-white/10 p-5">
                <h2 className="font-semibold text-amber-300">
                  Under review ({reviewRecords.length})
                </h2>
              </div>
              {reviewRecords.length === 0 ? (
                <p className="p-5 text-sm text-white/40">No records require review.</p>
              ) : (
                reviewRecords.map((v) => (
                  <VerificationCard
                    key={v.id}
                    verification={v}
                    savedCase={caseByVerificationId.get(v.id)}
                    onCreateCase={(id) => router.push(`/cases/new?verification_id=${id}`)}
                  />
                ))
              )}
            </section>

            {cases.some((c) => !verifications.some((v) => v.id === c.verification_id)) && (
              <p className="mt-6 text-xs text-white/40">
                Some saved cases reference verification records that are no longer available.
              </p>
            )}
          </>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-xl border border-white/20 px-5 py-3 text-sm"
          >
            Return to dashboard
          </button>
          <button
            onClick={() => router.push("/verify")}
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
          >
            Verify another participant
          </button>
        </div>
      </div>
    </main>
  );
}

