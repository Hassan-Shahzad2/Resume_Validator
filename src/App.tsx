import { useCallback, useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Coffee, FileText, Info, Loader2, Mail, PlayCircle, Send, Sparkles, Trash2, UploadCloud, User, X } from "lucide-react";
import { useEngine } from "./useEngine";

/** n8n workflow: PDF → text → Groq evaluation → Supabase → Gmail decision email. */
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL ?? "https://hassan115.app.n8n.cloud/webhook/HR";
const DEMO_MAIL = "mailto:contact.hassanshahzad@gmail.com?subject=Resume%20Screening%20demo&body=Hi%20Hassan%2C%20I%27d%20like%20to%20try%20Resume%20Screening.%20A%20good%20time%20for%20me%20is%3A%20";
const DEMO_VIDEO = "https://www.linkedin.com/posts/muhammad-hassan-182439388_artificialintelligence-ai-resumescreening-activity-7480897267533561857-cgvn";
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_WHY = 800;

type Fields = { name: string; email: string; why: string };
type Errors = Partial<Record<keyof Fields | "resume", string>>;
type Toast = { id: number; type: "error" | "success" | "info"; text: string };

const fmtBytes = (b: number) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(2)} MB`);
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

const steps = [
  { title: "Upload", text: "Your PDF and details reach our n8n workflow." },
  { title: "AI review", text: "Groq LLM extracts skills & experience and scores the fit." },
  { title: "Decision", text: "Shortlist or not — you get a personal email either way." },
];

export default function App() {
  const [f, setF] = useState<Fields>({ name: "", email: "", why: "" });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [drag, setDrag] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const { engine, submissionFailed } = useEngine();

  const toast = useCallback((type: Toast["type"], text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, type, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);

  // stop the browser opening files dropped outside the zone
  useEffect(() => {
    const prevent = (e: Event) => e.preventDefault();
    window.addEventListener("dragover", prevent);
    window.addEventListener("drop", prevent);
    return () => {
      window.removeEventListener("dragover", prevent);
      window.removeEventListener("drop", prevent);
    };
  }, []);

  const set = (k: keyof Fields) => (v: string) => {
    setF((s) => ({ ...s, [k]: k === "why" ? v.slice(0, MAX_WHY) : v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function pick(next?: File | null) {
    if (!next) return;
    if (!(next.type === "application/pdf" || /\.pdf$/i.test(next.name))) {
      setErrors((e) => ({ ...e, resume: "Only PDF files are accepted." }));
      toast("error", "That file isn't a PDF. Please upload a PDF resume.");
      return;
    }
    if (next.size > MAX_BYTES) {
      setErrors((e) => ({ ...e, resume: "File exceeds the 10 MB limit." }));
      toast("error", "Your file is larger than 10 MB. Please upload a smaller PDF.");
      return;
    }
    setFile(next);
    setErrors((e) => ({ ...e, resume: undefined }));
  }

  function validate() {
    const e: Errors = {};
    if (!f.name.trim()) e.name = "Please enter your name.";
    if (!f.email.trim()) e.email = "Please enter your email.";
    else if (!isEmail(f.email)) e.email = "Enter a valid email address.";
    if (!f.why.trim()) e.why = "Please tell us why you want to join.";
    if (!file) e.resume = "Please upload your resume as a PDF.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      toast("error", "Please fix the highlighted fields before submitting.");
      return;
    }
    const body = new FormData();
    body.append("name", f.name.trim());
    body.append("email", f.email.trim());
    body.append("why_join", f.why.trim());
    body.append("resume", file!);

    setLoading(true);
    try {
      const res = await fetch(WEBHOOK_URL, { method: "POST", body });
      const text = await res.text();
      if (!res.ok) throw new Error(`Server responded with ${res.status}: ${text}`);
      toast("success", "Application submitted successfully!");
      setDone(true);
    } catch (err) {
      console.error("Submission error:", err);
      toast("error", "We couldn't submit your application. Please try again.");
      submissionFailed();
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setF({ name: "", email: "", why: "" });
    setFile(null);
    setErrors({});
    setDone(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast("info", "Form cleared. You can submit another application.");
  }

  return (
    <div className="relative min-h-svh overflow-x-hidden bg-slate-950 text-slate-300">
      {/* background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="blob absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-indigo-600/25 blur-[120px]" />
        <div className="blob absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-[120px] [animation-delay:-5s]" />
        <div className="blob absolute bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-[120px] [animation-delay:-9s]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)", backgroundSize: "56px 56px" }}
        />
      </div>

      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="ResumeScreen.AI home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30">
            <FileText size={18} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            ResumeScreen<span className="text-cyan-400">.AI</span>
          </span>
        </a>
        <span className="hidden items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/50 px-4 py-1.5 text-xs font-medium text-slate-400 backdrop-blur sm:flex">
          <span className={`h-2 w-2 rounded-full ${engine === "on" ? "animate-pulse bg-emerald-400" : engine === "off" ? "bg-amber-300" : "bg-slate-500"}`} />
          {engine === "on" ? "AI engine online" : engine === "off" ? "Available on request" : "Checking the engine"}
        </span>
      </header>

      <main className="relative mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        {engine === "off" && <DemoNotice />}

        {/* hero */}
        <section className="grid items-center gap-12 pt-6 lg:grid-cols-2 lg:pt-14">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-200">
              <Sparkles size={14} /> Powered by intelligent candidate matching
            </span>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.2rem)] font-bold leading-[1.05] tracking-tight text-white">
              Your resume,
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">screened in seconds.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-slate-400">
              Upload your resume and our AI recruitment engine analyses your profile against the role. Qualified candidates move to the next stage
              automatically — and everyone hears back by email.
            </p>
            <ol className="mt-9 grid gap-3 sm:grid-cols-3">
              {steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.1 }}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur"
                >
                  <span className="font-display text-sm font-bold text-cyan-300">0{i + 1}</span>
                  <p className="mt-1 text-sm font-semibold text-white">{s.title}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-slate-400">{s.text}</p>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }} className="relative mx-auto w-full max-w-md">
            <ScanIllustration />
          </motion.div>
        </section>

        {/* form */}
        {engine !== "off" && <section className="mt-16 sm:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_30px_80px_-30px_rgba(2,6,23,0.9)] backdrop-blur-xl sm:p-10"
          >
            <div className="mb-8 text-center">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">Submit your application</h2>
              <p className="mt-2 text-sm text-slate-400">All fields are required. Takes about a minute.</p>
            </div>

            <form onSubmit={onSubmit} noValidate className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Floating id="name" label="Full name" icon={<User size={18} />} value={f.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                <Floating
                  id="email"
                  label="Email address"
                  type="email"
                  icon={<Mail size={18} />}
                  value={f.email}
                  onChange={set("email")}
                  onBlur={() => f.email.trim() && !isEmail(f.email) && setErrors((e) => ({ ...e, email: "Enter a valid email address." }))}
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="why" className="mb-2 flex justify-between text-sm font-medium text-slate-300">
                  Why do you want to join?
                  <span className={`font-mono text-xs ${f.why.length > MAX_WHY * 0.9 ? "text-amber-400" : "text-slate-500"}`}>
                    {f.why.length} / {MAX_WHY}
                  </span>
                </label>
                <textarea
                  id="why"
                  rows={4}
                  value={f.why}
                  onChange={(e) => set("why")(e.target.value)}
                  placeholder="A few lines about your motivation and what you'd bring…"
                  aria-invalid={!!errors.why}
                  className={`${fieldCls(!!errors.why)} min-h-28 resize-y px-4`}
                />
                <ErrorText text={errors.why} />
              </div>

              <div>
                <span className="mb-2 block text-sm font-medium text-slate-300">Resume (PDF, max 10 MB)</span>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => input.current?.click()}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), input.current?.click())}
                  onDragEnter={(e) => (e.preventDefault(), setDrag(true))}
                  onDragOver={(e) => e.preventDefault()}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e: DragEvent) => {
                    e.preventDefault();
                    setDrag(false);
                    pick(e.dataTransfer.files?.[0]);
                  }}
                  className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center outline-none transition focus-visible:ring-4 focus-visible:ring-cyan-400/20 ${
                    drag ? "border-cyan-400 bg-cyan-400/10" : errors.resume ? "border-rose-400/60 bg-rose-500/5" : "border-slate-700 bg-slate-950/40 hover:border-cyan-400/50"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {file ? (
                      <motion.div key="file" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 text-left">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose-500/15 font-display text-xs font-bold text-rose-300">PDF</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-white">{file.name}</span>
                          <span className="text-xs text-slate-500">{fmtBytes(file.size)} · ready to submit</span>
                        </span>
                        <button
                          type="button"
                          aria-label="Remove file"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                            if (input.current) input.current.value = "";
                          }}
                          className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                          <Trash2 size={18} />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid place-items-center gap-2">
                        <motion.span animate={{ y: drag ? -4 : 0 }} className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                          <UploadCloud size={24} />
                        </motion.span>
                        <p className="text-sm text-slate-300">
                          Drag & drop your resume, or <span className="font-semibold text-cyan-300">browse</span>
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <input ref={input} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
                <ErrorText text={errors.resume} />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/30 disabled:cursor-wait disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Analysing your application…
                  </>
                ) : (
                  <>
                    <Send size={18} /> Submit application
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </section>}
      </main>

      <footer className="relative pb-8 text-center text-xs text-slate-500">n8n · Groq LLM · Supabase · Gmail API</footer>

      <SuccessModal open={done} onClose={() => setDone(false)} onReset={reset} />
      <Toasts toasts={toasts} dismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
    </div>
  );
}

/** A small sign on a string, shown while the n8n workflow is switched off. */
function DemoNotice() {
  return (
    <motion.aside role="status" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto mb-10 max-w-3xl">
      <div className="sway">
        <svg viewBox="0 0 240 46" className="mx-auto block h-[46px] w-60 text-slate-600" aria-hidden>
          <path d="M120 8L26 46M120 8L214 46" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <circle cx="120" cy="8" r="7" className="fill-cyan-400" />
        </svg>
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-center shadow-[0_30px_80px_-30px_rgba(2,6,23,0.9)] backdrop-blur-xl sm:flex-row sm:items-start sm:p-8 sm:text-left">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300">
            <Coffee size={27} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">Applications are taking a short break</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-slate-400">
              ResumeScreen.AI is an independent project. To keep it free, the screening engine runs for demos instead of around the clock. If you'd like
              to try it, send me a message and I'll gladly switch it on for you.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <a href={DEMO_MAIL} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 px-5 py-2.5 font-semibold text-white transition hover:brightness-110">
                <Mail size={18} /> Ask for a demo
              </a>
              <a href={DEMO_VIDEO} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-2.5 font-medium text-white transition hover:border-cyan-400/60">
                <PlayCircle size={18} /> Watch it in action
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

const fieldCls = (invalid: boolean) =>
  `w-full rounded-xl border bg-slate-950/50 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:ring-4 ${
    invalid ? "border-rose-400/60 focus:ring-rose-400/15" : "border-slate-700/70 focus:border-cyan-400/60 focus:ring-cyan-400/10"
  }`;

function ErrorText({ text }: { text?: string }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 flex items-center gap-1.5 text-[13px] text-rose-300"
        >
          <AlertCircle size={15} /> {text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** Input with a label that floats up when focused or filled. */
function Floating(props: {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">{props.icon}</span>
        <input
          id={props.id}
          type={props.type ?? "text"}
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          onBlur={props.onBlur}
          placeholder=" "
          autoComplete={props.autoComplete}
          aria-invalid={!!props.error}
          className={`peer pl-11 pr-4 ${fieldCls(!!props.error)}`}
        />
        <label
          htmlFor={props.id}
          className="pointer-events-none absolute left-11 top-1/2 -translate-y-1/2 rounded px-1 text-slate-400 transition-all peer-focus:bg-slate-900 peer-[:not(:placeholder-shown)]:bg-slate-900 peer-focus:left-3 peer-focus:top-0 peer-focus:text-xs peer-focus:text-cyan-300 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
        >
          {props.label}
        </label>
      </div>
      <ErrorText text={props.error} />
    </div>
  );
}

function ScanIllustration() {
  return (
    <div className="relative">
      <div className="absolute inset-8 rounded-full border border-indigo-400/15" />
      <div className="absolute inset-16 rounded-full border border-dashed border-cyan-400/15" />
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="relative mx-auto my-10 w-[62%]">
        <div className="relative overflow-hidden rounded-2xl border border-slate-600/30 bg-gradient-to-br from-slate-800 to-slate-900 p-5 shadow-[0_30px_60px_rgba(2,6,23,.6)]">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400" />
            <span className="grid flex-1 gap-1.5">
              <span className="h-2.5 w-3/4 rounded-full bg-slate-600" />
              <span className="h-2 w-1/2 rounded-full bg-slate-700" />
            </span>
          </div>
          {[100, 85, 92, 50, 100, 78, 50, 90].map((w, i) => (
            <span key={i} className={`mt-3 block h-2 rounded-full ${w === 50 ? "bg-slate-600" : "bg-slate-700/80"}`} style={{ width: `${w}%` }} />
          ))}
          <div className="scan pointer-events-none absolute inset-x-0 top-0">
            <div className="h-12 bg-gradient-to-b from-transparent to-cyan-400/30" />
            <div className="h-0.5 bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
          </div>
        </div>
        <div className="absolute -bottom-5 -right-6 flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-slate-950/90 px-3 py-2 shadow-xl">
          <CheckCircle2 size={18} className="text-emerald-400" />
          <span className="text-xs font-semibold text-white">92 · Shortlist</span>
        </div>
        <div className="absolute -left-10 top-28 rounded-xl border border-indigo-400/30 bg-slate-950/90 px-3 py-1.5 text-[11px] font-medium text-indigo-200 shadow-xl">
          Python · SQL · APIs
        </div>
      </motion.div>
    </div>
  );
}

function SuccessModal({ open, onClose, onReset }: { open: boolean; onClose: () => void; onReset: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 20, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl"
          >
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-white/10">
              <X size={18} />
            </button>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring" }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 size={34} />
            </motion.div>
            <h3 id="success-title" className="mt-5 font-display text-2xl font-bold text-white">
              Application received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Our AI is reviewing your resume now. You'll receive an email with the outcome shortly — keep an eye on your inbox (and spam folder).
            </p>
            <button onClick={onReset} className="mt-7 h-11 w-full rounded-xl bg-white font-semibold text-slate-900 hover:bg-slate-200">
              Submit another application
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toasts({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  const tone = {
    error: { cls: "border-rose-400/30 text-rose-200", Icon: AlertCircle },
    success: { cls: "border-emerald-400/30 text-emerald-200", Icon: CheckCircle2 },
    info: { cls: "border-cyan-400/30 text-cyan-200", Icon: Info },
  };
  return (
    <div className="fixed bottom-4 right-4 z-[60] grid w-[min(360px,calc(100vw-2rem))] gap-2" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => {
          const { cls, Icon } = tone[t.type];
          return (
            <motion.button
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              onClick={() => dismiss(t.id)}
              className={`flex items-start gap-3 rounded-xl border bg-slate-900/95 p-4 text-left text-sm shadow-xl backdrop-blur ${cls}`}
            >
              <Icon size={18} className="mt-0.5 shrink-0" />
              <span className="text-slate-200">{t.text}</span>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
