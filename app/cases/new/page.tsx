"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type Result = {
  verification_id: number;
  decision: "verified" | "manual_review" | "no_match";
  similarity_score: number;
  threshold: number;
  student: {
    id: number;
    registration_number: string;
    name: string;
    email: string;
    department: string;
    year: number;
  } | null;
};

function NewCaseContent() {

  const router = useRouter();
  const params = useSearchParams();
  const [result, setResult] = useState<Result | null>(null);
  const [notes, setNotes] = useState("");
  const [reason, setReason] = useState("Identity clarification");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [createdId, setCreatedId] = useState<number | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("veriphy_latest_face_result");
    if (!raw) {
      setError("No recent verification result was found. Please verify a face first.");
      return;
    }
    try {
      const parsed = JSON.parse(raw) as Result;
      const requestedId = Number(params.get("verification_id"));
      if (requestedId && parsed.verification_id !== requestedId) {
        setError("The verification ID does not match the latest result. Please verify again.");
        return;
      }
      if (parsed.decision === "verified") {
        setError("This verification is already verified. No review case is needed.");
        return;
      }
      setResult(parsed);
    } catch {
      setError("Could not read the verification result. Please verify again.");
    }
  }, [params]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!result) return;
    const token = localStorage.getItem("veriphy_access_token");
    if (!token) {
      setError("Your session has expired. Please log in again.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API}/cases/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          verification_id: result.verification_id,
          notes: `Reason: ${reason}. Similarity score: ${result.similarity_score.toFixed(5)}. Threshold: ${result.threshold.toFixed(3)}. ${notes}`.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Could not create the case.");
      }
      setCreatedId(data.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Case creation failed.");
    } finally {
      setBusy(false);
    }
  }

  if (createdId !== null) {
    return (
      <main className="min-h-screen bg-[#05070a] p-8 text-white">
        <section className="mx-auto mt-20 max-w-xl rounded-3xl border border-emerald-400/20 p-8 text-center">
          <h1 className="text-2xl font-semibold text-emerald-300">Case added successfully</h1>
          <p className="mt-4 text-sm text-white/60">Case ID: {createdId}</p>
          <p className="mt-2 text-sm text-white/50">The case has been saved for review.</p>
          <button onClick={() => router.push("/cases")} className="mt-6 rounded-xl bg-white px-5 py-3 font-semibold text-black">View verification cases</button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#05070a] p-6 text-white">
      <section className="mx-auto max-w-2xl">
        <button onClick={() => router.push("/verification/result")} className="mb-6 text-sm text-white/60">← Back to result</button>
        <h1 className="text-3xl font-semibold">Create verification case</h1>
        <p className="mt-2 text-sm text-white/50">Non-verified or uncertain identity results require officer review.</p>

        {result && (
          <div className="mt-6 rounded-2xl border border-white/10 p-5">
            <div className="text-xs text-white/50">Verification record #{result.verification_id}</div>
            <div className="mt-3 text-lg font-semibold">{result.student?.name || "Unknown / unenrolled person"}</div>
            <div className="mt-1 text-sm text-white/50">{result.student?.registration_number || "No enrolled student matched"}</div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div><div className="text-white/40">Decision</div><div className="mt-1">{result.decision.replace("_", " ")}</div></div>
              <div><div className="text-white/40">Similarity score</div><div className="mt-1">{(result.similarity_score * 100).toFixed(2)}%</div></div>
            </div>
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-5 rounded-2xl border border-white/10 p-6">
          <label className="block text-sm">Reason
            <select value={reason} onChange={e => setReason(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080b10] p-3">
              <option>Identity clarification</option>
              <option>Face not found in enrolled database</option>
              <option>Low similarity score</option>
              <option>Ambiguous match</option>
              <option>ID card not presented</option>
              <option>Other</option>
            </select>
          </label>
          <label className="block text-sm">Officer notes
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080b10] p-3" placeholder="Add relevant context for the reviewer" />
          </label>
          {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
          <button disabled={!result || busy} className="w-full rounded-xl bg-white px-5 py-3 font-semibold text-black disabled:opacity-50">{busy ? "Saving case..." : "Submit case for review"}</button>
        </form>
      </section>
    </main>
  );
}

export default function NewCasePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#05070a] p-6 text-white">
        <section className="mx-auto max-w-2xl">
          <p className="text-sm text-white/50">Loading case form...</p>
        </section>
      </main>
    }>
      <NewCaseContent />
    </Suspense>
  );
}