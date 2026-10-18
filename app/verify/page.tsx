"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Camera, CheckCircle2, Fingerprint, ScanFace,
  ShieldCheck, UserRound, XCircle
} from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type Result = {
  verification_id: number;
  decision: "match_candidate" | "manual_review" | "no_match";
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

export default function VerifyPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  async function startCamera() {
    setError("");
    setMessage("");
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera access is unavailable. Open the app on localhost or HTTPS.");
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraReady(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start the camera.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraReady(false);
  }

  async function captureAndVerify() {
    setError("");
    setMessage("");

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
      setError("Start the camera and wait for the live preview before capturing.");
      return;
    }

    const token = localStorage.getItem("veriphy_access_token");
    if (!token) {
      setError("Your security session is missing or expired. Please log in again.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setError("Could not prepare the camera image.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.92)
    );
    if (!blob) {
      setError("Could not capture the image. Please try again.");
      return;
    }

    setBusy(true);
    setMessage("Sending captured image to the face verification service…");

    try {
      const form = new FormData();
      form.append("image", blob, "verification-capture.jpg");

      const response = await fetch(`${API}/face/verify`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string" ? data.detail : "Verification request failed."
        );
      }

      const result = data as Result;
      sessionStorage.setItem("veriphy_latest_face_result", JSON.stringify(result));
      stopCamera();
      router.push("/verification/result");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Verification failed.");
      setMessage("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#05070a] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <Fingerprint className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[9px] uppercase tracking-[0.22em] text-white/35">Live face verification</div>
            </div>
          </div>
          <button onClick={() => router.push("/dashboard")} className="flex items-center gap-2 text-xs text-white/50 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </button>
        </header>

        <h1 className="text-3xl font-semibold">Verify student identity</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/45">
          Capture a consenting participant and compare the image against enrolled reference embeddings.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm"><Camera className="h-4 w-4 text-blue-400" /> Camera capture</div>
              <span className="text-[10px] uppercase tracking-widest text-white/35">{cameraReady ? "Camera active" : "Camera stopped"}</span>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video ref={videoRef} muted playsInline className="h-full w-full object-cover" />
              {!cameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/35">
                  <UserRound className="h-10 w-10" />
                  <p className="text-xs">Start the camera to see the live preview</p>
                </div>
              )}
            </div>
            <canvas ref={canvasRef} className="hidden" />

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={startCamera} disabled={busy} className="h-12 rounded-xl border border-white/10 bg-white/[0.04] text-sm hover:bg-white/[0.08] disabled:opacity-40">
                Start camera
              </button>
              <button type="button" onClick={captureAndVerify} disabled={!cameraReady || busy} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black disabled:opacity-40">
                <ScanFace className="h-4 w-4" /> {busy ? "Verifying…" : "Capture & verify"}
              </button>
            </div>
            <button type="button" onClick={stopCamera} disabled={!cameraReady || busy} className="mt-3 w-full py-2 text-xs text-white/40 hover:text-white disabled:opacity-30">
              Stop camera
            </button>

            {message && <div className="mt-4 rounded-xl border border-blue-400/20 bg-blue-400/[0.04] p-3 text-xs leading-5 text-blue-200">{message}</div>}
            {error && <div role="alert" className="mt-4 flex gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.04] p-3 text-xs leading-5 text-red-300"><XCircle className="h-4 w-4 shrink-0" />{error}</div>}
          </section>

          <aside className="space-y-5">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
              <ShieldCheck className="h-5 w-5 text-blue-400" />
              <h2 className="mt-4 text-sm font-semibold">Verification pipeline</h2>
              <ul className="mt-5 space-y-4 text-xs text-white/55">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Face detection and embedding</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Compare with enrolled samples</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Apply threshold and ambiguity rule</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Save the verification result</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-blue-400/15 bg-blue-400/[0.035] p-4 text-xs leading-5 text-white/50">
              Similarity is a raw cosine score, not a probability or proof of identity. Treat matches as candidates and use human review for consequential decisions.
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
