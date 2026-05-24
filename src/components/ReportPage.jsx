import { useEffect, useState } from "react";
import { formatCurrency, formatPct } from "../utils/feasibility";
import { generateThesis } from "../utils/anthropic";

const VERDICT_CONFIG = {
  GO: { bg: "bg-green-500", text: "text-white", label: "GO" },
  "PROCEED WITH CAUTION": {
    bg: "bg-amber-400",
    text: "text-[#0F1117]",
    label: "PROCEED WITH CAUTION",
  },
  "NO-GO": { bg: "bg-red-600", text: "text-white", label: "NO-GO" },
};

function MonoNum({ children, className = "" }) {
  return (
    <span
      className={`font-mono ${className}`}
      style={{ fontFamily: "IBM Plex Mono, monospace" }}
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
      {children}
    </p>
  );
}

export default function ReportPage({ inputs, costIntel, result, onBack }) {
  const [thesis, setThesis] = useState(null);
  const [thesisLoading, setThesisLoading] = useState(true);
  const [thesisError, setThesisError] = useState(null);

  const verdict = VERDICT_CONFIG[result.verdict];
  const runTime = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  useEffect(() => {
    setThesisLoading(true);
    setThesisError(null);
    generateThesis(inputs, costIntel, result)
      .then(setThesis)
      .catch((e) => setThesisError(e.message))
      .finally(() => setThesisLoading(false));
  }, []);

  const costRows = [
    { label: "Acquisition Cost", low: inputs.acquisitionPrice, mid: inputs.acquisitionPrice, high: inputs.acquisitionPrice, accent: false },
    { label: "Hard Cost", low: result.hardCost.low, mid: result.hardCost.mid, high: result.hardCost.high, accent: false },
    { label: "Soft Cost", low: result.softCost.low, mid: result.softCost.mid, high: result.softCost.high, accent: false },
    { label: "Total All-In Cost", low: result.totalCost.low, mid: result.totalCost.mid, high: result.totalCost.high, accent: true, bold: true },
    { label: "Target Exit Value", low: inputs.targetExit, mid: inputs.targetExit, high: inputs.targetExit, accent: false, bold: true },
    { label: "Gross Profit (mid)", low: null, mid: result.grossProfit, high: null, accent: result.grossProfit > 0, negative: result.grossProfit < 0 },
    { label: "Return on Cost (mid)", low: null, mid: result.returnOnCost, high: null, pct: true, accent: result.returnOnCost > 0 },
    { label: "Projected Margin (mid)", low: null, mid: result.margin, high: null, pct: true, accent: result.margin > 0 },
  ];

  return (
    <div className="min-h-screen bg-[#0F1117] text-white flex flex-col" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "28px 28px" }}>

      {/* Header */}
      <header className="border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-gray-400 hover:text-[#F59E0B] tracking-widest uppercase transition-colors"
        >
          ← New Analysis
        </button>
        <span
          className="text-xl font-bold tracking-tight text-white"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          PARCEL
        </span>
        <span className="text-xs text-gray-500">{runTime}</span>
      </header>

      {/* Verdict Banner */}
      <div className={`${verdict.bg} ${verdict.text} px-8 py-8`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase opacity-70 mb-1">
              Feasibility Verdict
            </p>
            <h1
              className="text-5xl font-bold tracking-tight leading-none"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {verdict.label}
            </h1>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold opacity-80">{inputs.address}</p>
            <p className="text-sm opacity-60">{costIntel.label}</p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto w-full px-8 py-12 flex flex-col gap-14">

        {/* Cost Stack */}
        <section>
          <SectionLabel>Cost Stack — Low / Mid / High Scenarios</SectionLabel>
          <div className="border border-white/10">
            {/* Column headers */}
            <div className="grid grid-cols-4 border-b border-white/10 bg-white/5 px-4 py-2">
              <span className="text-xs text-gray-400 col-span-1">Line Item</span>
              <span className="text-xs text-gray-400 text-right font-mono" style={{ fontFamily: "IBM Plex Mono, monospace" }}>Low</span>
              <span className="text-xs text-amber-400 text-right font-mono" style={{ fontFamily: "IBM Plex Mono, monospace" }}>Mid</span>
              <span className="text-xs text-gray-400 text-right font-mono" style={{ fontFamily: "IBM Plex Mono, monospace" }}>High</span>
            </div>
            {costRows.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-4 px-4 py-3 border-b border-white/5 last:border-b-0 ${
                  row.bold ? "bg-white/5" : ""
                }`}
              >
                <span className={`text-sm ${row.bold ? "text-white font-semibold" : "text-gray-300"}`}>
                  {row.label}
                </span>
                <MonoNum className={`text-right text-sm ${row.negative ? "text-red-400" : "text-gray-400"}`}>
                  {row.low !== null ? formatCurrency(row.low) : "—"}
                </MonoNum>
                <MonoNum
                  className={`text-right text-sm font-semibold ${
                    row.negative
                      ? "text-red-400"
                      : row.accent
                      ? "text-amber-400"
                      : row.pct
                      ? row.mid >= 20
                        ? "text-green-400"
                        : row.mid >= 10
                        ? "text-amber-400"
                        : "text-red-400"
                      : "text-white"
                  }`}
                >
                  {row.mid !== null
                    ? row.pct
                      ? formatPct(row.mid)
                      : formatCurrency(row.mid)
                    : "—"}
                </MonoNum>
                <MonoNum className={`text-right text-sm ${row.negative ? "text-red-400" : "text-gray-400"}`}>
                  {row.high !== null ? formatCurrency(row.high) : "—"}
                </MonoNum>
              </div>
            ))}
          </div>
        </section>

        {/* Construction Intelligence */}
        <section>
          <SectionLabel>Nashville Construction Intelligence</SectionLabel>
          <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">
            Based on current subcontractor market conditions · {new Date().getFullYear()}
          </p>
          <div className="border border-white/10 p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Hard Cost Range / sqft</p>
              <MonoNum className="text-2xl text-amber-400 font-semibold">
                ${costIntel.hardCostPerSqft.low}–${costIntel.hardCostPerSqft.high}
              </MonoNum>
              <p className="text-xs text-gray-500 mt-1">per sqft (Nashville, 2025)</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Typical Timeline</p>
              <MonoNum className="text-2xl text-amber-400 font-semibold">
                {costIntel.typicalTimeline} mo
              </MonoNum>
              <p className="text-xs text-gray-500 mt-1">your input: {inputs.timeline} months</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Soft Cost Loading</p>
              <MonoNum className="text-2xl text-amber-400 font-semibold">
                {(costIntel.softCostPct * 100).toFixed(0)}%
              </MonoNum>
              <p className="text-xs text-gray-500 mt-1">of hard cost</p>
            </div>
          </div>
          <div className="border border-t-0 border-white/10 px-6 py-4">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Key Cost Driver</p>
            <p className="text-sm text-gray-300">{costIntel.notes}</p>
          </div>
          <div className="border border-t-0 border-white/10 px-6 py-4">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Typical Build Size</p>
            <p className="text-sm text-gray-300">
              {costIntel.typicalSqft.min.toLocaleString()}–{costIntel.typicalSqft.max.toLocaleString()} sqft ·{" "}
              <span className="text-gray-500">your input: </span>
              {Number(inputs.sqft).toLocaleString()} sqft
            </p>
          </div>
        </section>

        {/* AI Thesis */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <SectionLabel>Development Thesis</SectionLabel>
            <span className="text-xs text-gray-500 uppercase tracking-widest">
              Generated by Parcel Intelligence
            </span>
          </div>
          <div className="border border-white/10 p-6 min-h-[160px]">
            {thesisLoading && (
              <div className="flex items-center gap-3 text-gray-400">
                <span className="text-amber-400 animate-pulse">●</span>
                <span className="text-sm">Generating analysis...</span>
              </div>
            )}
            {thesisError && (
              <div className="text-red-400 text-sm">
                <p className="font-semibold mb-1">API Error</p>
                <p className="text-gray-400">{thesisError}</p>
                <p className="text-gray-500 text-xs mt-2">
                  Ensure VITE_ANTHROPIC_API_KEY is set in your .env file.
                </p>
              </div>
            )}
            {thesis && (
              <div className="text-gray-200 text-sm leading-relaxed space-y-4">
                {thesis.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Assumptions Footer */}
        <section>
          <SectionLabel>Run Assumptions</SectionLabel>
          <div className="border border-white/10">
            {[
              ["Address", inputs.address],
              ["Project Type", costIntel.label],
              ["Acquisition Price", formatCurrency(inputs.acquisitionPrice)],
              ["Target Exit Value", formatCurrency(inputs.targetExit)],
              ["Square Footage", `${Number(inputs.sqft).toLocaleString()} sqft`],
              ["Timeline", `${inputs.timeline} months`],
              ["Analysis Run", runTime],
            ].map(([k, v], i) => (
              <div
                key={i}
                className="grid grid-cols-2 px-4 py-2 border-b border-white/5 last:border-b-0"
              >
                <span className="text-xs text-gray-500 uppercase tracking-widest">{k}</span>
                <MonoNum className="text-xs text-gray-300">{v}</MonoNum>
              </div>
            ))}
          </div>
        </section>

        <button
          onClick={onBack}
          className="self-start border border-white/20 text-white text-xs font-semibold tracking-widest uppercase px-8 py-3 hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors mb-8"
        >
          ← Run Another Analysis
        </button>
      </div>
    </div>
  );
}
