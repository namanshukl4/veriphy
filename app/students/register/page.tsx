"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, CheckCircle2, Fingerprint, ShieldCheck } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type Student = {
  id: number;
  registration_number: string;
  name: string;
  email: string;
  department: string;
  year: number;
};

export default function RegisterStudentPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [registrationNumber, setRegistrationNumber] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("Computer Engineering");
  const [year, setYear] = useState("4");
  const [student, setStudent] = useState<Student | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capture, setCapture] = useState<Blob | null>(null);
  const [captureUrl, setCaptureUrl] = useState("");
  const [sampleCount, setSampleCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (captureUrl) URL.revokeObjectURL(captureUrl);
    };
  }, [captureUrl]);

  async function startCamera() {
    setError("");
    setMessage("");

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera access is unavailable. Open this page on localhost or HTTPS.");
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
      setError(e instanceof Error ? e.message : "Could not open the camera.");
    }
  }

  function takeCapture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
      setError("Wait until the camera preview is ready, then capture again.");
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

    canvas.toBlob((blob) => {
      if (!blob) {
        setError("Could not capture the image.");
        return;
      }

      if (captureUrl) URL.revokeObjectURL(captureUrl);

      setCapture(blob);
      setCaptureUrl(URL.createObjectURL(blob));
      setError("");
      setMessage("Image captured. Check the preview before continuing.");
    }, "image/jpeg", 0.92);
  }

  async function createStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!capture) {
      setError("Capture a face image before registering.");
      return;
    }

    const token = localStorage.getItem("veriphy_access_token");
    if (!token) {
      setError("Your security session has expired. Please log in again.");
      return;
    }

    setBusy(true);

    try {
      let enrolledStudent = student;

      if (!enrolledStudent) {
        const response = await fetch(`${API}/students/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            registration_number: registrationNumber.trim(),
            name: name.trim(),
            email: email.trim(),
            department: department.trim(),
            year: Number(year),
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Student registration failed.");
        }

        enrolledStudent = data as Student;
        setStudent(enrolledStudent);
      }

      const form = new FormData();
      form.append("image", capture, "face-sample.jpg");

      const response = await fetch(
        `${API}/face/enroll/${enrolledStudent.id}`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: form,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          `${data.detail || "Face enrollment failed."} Student record ID: ${enrolledStudent.id}. You can retry enrollment without registering the student again.`,
        );
      }

      setSampleCount(data.reference_sample_count ?? sampleCount + 1);
      setCapture(null);
      if (captureUrl) URL.revokeObjectURL(captureUrl);
      setCaptureUrl("");
      setMessage(
        `Reference sample ${data.reference_sample_count} of ${data.maximum_reference_samples} enrolled for ${enrolledStudent.name}.`,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Registration failed.");
    } finally {
      setBusy(false);
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraReady(false);
  }

  return (
    <main className="min-h-screen bg-[#05070a] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-9 flex items-center justify-between border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <Fingerprint className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="text-sm font-semibold">VERIPHY</div>
              <div className="text-[9px] uppercase tracking-[0.22em] text-white/35">
                Demo enrollment
              </div>
            </div>
          </div>
          <button onClick={() => router.push("/dashboard")} className="flex items-center gap-2 text-xs text-white/50 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </button>
        </header>

        <div className="mb-8">
          <div className="text-xs uppercase tracking-[0.2em] text-blue-400">Consenting participants only</div>
          <h1 className="mt-2 text-3xl font-semibold">Register a demo student</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/40">
            Create a temporary student record and enroll a face reference sample.
            Capture additional samples under the same student record to improve variation in the demo.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <form onSubmit={createStudent} className="space-y-5 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="text-sm font-semibold">Student details</h2>

            <Field label="Registration number">
              <input required disabled={!!student} value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className={inputClass} placeholder="e.g. DEMO001" />
            </Field>
            <Field label="Full name">
              <input required disabled={!!student} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Participant's name" />
            </Field>
            <Field label="Email">
              <input required type="email" disabled={!!student} value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="participant@example.com" />
            </Field>
            <Field label="Department">
              <input required disabled={!!student} value={department} onChange={(e) => setDepartment(e.target.value)} className={inputClass} />
            </Field>
            <Field label="Year of study">
              <select disabled={!!student} value={year} onChange={(e) => setYear(e.target.value)} className={inputClass}>
                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </Field>

            {student && (
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-3 text-xs text-emerald-300">
                Student record created: ID {student.id}. Further captures will enroll against this student.
              </div>
            )}

            <button disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black disabled:opacity-50">
              <ShieldCheck className="h-4 w-4" />
              {busy ? "Processing..." : student ? "Enroll captured sample" : "Register student & enroll face"}
            </button>

            {sampleCount > 0 && (
              <p className="text-xs text-white/45">
                {sampleCount} reference sample(s) enrolled. Capture a new image and submit again to add another sample.
              </p>
            )}
          </form>

          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Camera capture</h2>
              <span className="text-[10px] uppercase tracking-widest text-white/30">
                {cameraReady ? "Camera active" : "Camera stopped"}
              </span>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video ref={videoRef} muted playsInline className={`h-full w-full object-cover ${captureUrl ? "hidden" : ""}`} />
              {captureUrl && <img src={captureUrl} alt="Captured participant preview" className="h-full w-full object-contain" />}
              {!cameraReady && !captureUrl && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/30">
                  <Camera className="h-8 w-8" />
                  <p className="text-xs">Start the camera to begin</p>
                </div>
              )}
            </div>
            <canvas ref={canvasRef} className="hidden" />

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button type="button" onClick={startCamera} className="h-11 rounded-xl border border-white/10 bg-white/[0.04] text-xs font-medium hover:bg-white/[0.08]">
                Start camera
              </button>
              <button type="button" onClick={takeCapture} disabled={!cameraReady} className="h-11 rounded-xl bg-blue-500 text-xs font-semibold text-white disabled:opacity-40">
                Capture sample
              </button>
            </div>
            <button type="button" onClick={stopCamera} className="mt-3 w-full py-2 text-xs text-white/35 hover:text-white">
              Stop camera
            </button>

            <p className="mt-3 text-[11px] leading-5 text-white/35">
              Use good lighting, face the camera, and capture only one consenting participant per image. For additional samples, vary the capture slightly without obscuring the face.
            </p>

            {message && <div className="mt-4 flex gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-3 text-xs leading-5 text-emerald-300"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{message}</div>}
            {error && <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/[0.04] p-3 text-xs leading-5 text-red-300">{error}</div>}
          </section>
        </div>

        <p className="mt-6 text-[11px] leading-5 text-white/25">
          Prototype notice: face embeddings are sensitive biometric data. Obtain explicit consent, restrict access, and delete demo records when no longer needed. Similarity scores are not calibrated probabilities.
        </p>
      </div>
    </main>
  );
}

const inputClass = "h-11 w-full rounded-xl border border-white/[0.09] bg-black/20 px-3 text-sm text-white outline-none focus:border-blue-400/40 disabled:opacity-50";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-white/50">{label}</span>
      {children}
    </label>
  );
}
