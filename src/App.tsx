import { useState } from "react";
import "./App.css";

type LeadResult = {
  status: "HOT_LEAD" | "LOW_PRIORITY" | "AI_FAILED";
  message: string;
  score?: number | string;
};

export default function App() {
  const [name, setName] = useState("Paarth");
  const [company, setCompany] = useState("Google");
  const [result, setResult] = useState<LeadResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function qualifyLead() {
    setLoading(true);
    setResult(null);

    const url = `http://localhost:5678/webhook/text?name=${encodeURIComponent(
      name
    )}&company=${encodeURIComponent(company)}`;

    const res = await fetch(url);
    const data = await res.json();

    setResult(data);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <p className="text-sm text-zinc-400">n8n Automation Playground</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">
          AI Lead Qualifier
        </h1>
        <p className="mt-3 text-zinc-400">
          Score leads with an AI workflow, route them with n8n, and return a
          clean business-ready response.
        </p>

        <div className="mt-8 space-y-4">
          <input
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-white/30"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Lead name"
          />

          <input
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-white/30"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
          />

          <button
            onClick={qualifyLead}
            disabled={loading}
            className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-black hover:bg-zinc-200 disabled:opacity-50"
          >
            {loading ? "Qualifying..." : "Qualify Lead"}
          </button>
        </div>
{result && (
  <div
    className={`mt-8 rounded-2xl p-5 border ${
      result.status === "HOT_LEAD"
        ? "bg-yellow-500/10 border-yellow-400/30"
        : result.status === "LOW_PRIORITY"
        ? "bg-zinc-800/40 border-zinc-600/30"
        : "bg-red-500/10 border-red-400/30"
    }`}
  >
    <p className="text-sm text-zinc-400">Result</p>

    <h2
      className={`mt-2 text-2xl font-bold ${
        result.status === "HOT_LEAD"
          ? "text-yellow-300"
          : result.status === "LOW_PRIORITY"
          ? "text-zinc-300"
          : "text-red-300"
      }`}
    >
      {result.status === "HOT_LEAD"
        ? "🔥 High Value Lead"
        : result.status === "LOW_PRIORITY"
        ? "🧊 Low Priority Lead"
        : "⚠️ AI Failed"}
    </h2>

    {result.score !== undefined && (
      <p className="mt-1 text-zinc-300">Score: {result.score}</p>
    )}

    <p className="mt-4 text-zinc-200 whitespace-pre-line">
      {result.message}
    </p>
  </div>
)}
      </section>
    </main>
  );
}