"use client";
import { useState } from "react";

const SYSTEM_PROMPT = `You are a ceremonial scriptwriter and rites of passage expert. Generate a complete, heartfelt ceremony script for a life transition rite of passage. Include:

1. **Ceremony Overview** — Type of rite, cultural background, purpose
2. **Pre-Ceremony** — Setup, gathering, and opening remarks
3. **Invocation/Welcome** — Opening words setting the sacred space
4. **Narrative Section** — Story of the person/community undergoing the transition
5. **Symbolic Acts** — 2-4 ritual actions with full instructions and what they symbolize
6. **Vows/Commitments** — Words spoken by the initiate and/or community
7. **Blessing/Benediction** — Words of wisdom and good wishes from elders or community
8. **Closing & Celebration** — Final words and how to transition to celebration

Write in ceremonial, elevated language. Include stage directions in italics or brackets. Make it feel genuinely sacred and meaningful.`;

async function generateCeremony(riteType: string, culture: string, details: string) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "deepseek-ai/DeepSeek-V3-0324", messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "user", content: `Rite Type: ${riteType}\nCultural/Tradition: ${culture}\nSpecific Details: ${details}` }], temperature: 0.7, max_tokens: 3000 }),
  });
  if (!response.ok) throw new Error("Generation failed");
  return (await response.json()).choices?.[0]?.message?.content || "No output generated.";
}

const riteTypes = ["Birth Naming Ceremony", "Coming of Age / Initiation", "Vision Quest (Independence)", "Engagement / Betrothal", "Wedding / Union Ceremony", "Anniversary / Renewal of Vows", "Funeral / Memorial / Farewell", "Eldership / Sage Recognition", "Career Transition / Graduation", "Healing / Rebirth Ceremony", "Home Blessing / Housewarming"];

export default function RitesOfPassage() {
  const [riteType, setRiteType] = useState("Coming of Age / Initiation");
  const [culture, setCulture] = useState("Cross-Cultural / Universal");
  const [details, setDetails] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try { setOutput(await generateCeremony(riteType, culture, details)); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : "An error occurred."); }
    finally { setLoading(false); }
  };

  const render = (text: string) => text.split("\n").map((line, i) => {
    if (line.startsWith("# ")) return <h1 key={i} className="text-2xl font-bold text-blue-300 mt-4 mb-2">{line.slice(2)}</h1>;
    if (line.startsWith("## ")) return <h2 key={i} className="text-xl font-semibold text-blue-200 mt-3 mb-2">{line.slice(3)}</h2>;
    if (line.startsWith("### ")) return <h3 key={i} className="text-lg font-medium text-blue-100 mt-2 mb-1">{line.slice(4)}</h3>;
    if (line.startsWith("> ") || line.match(/^\[.+\]$/)) return <blockquote key={i} className="border-l-4 border-blue-500 pl-4 italic text-gray-300 my-2">{line}</blockquote>;
    if (line.startsWith("- ")) return <li key={i} className="ml-4 text-gray-300">{line.slice(2)}</li>;
    if (line.match(/^\d+\./)) return <li key={i} className="ml-4 text-gray-300 list-decimal">{line.replace(/^\d+\.\s*/, '')}</li>;
    if (line.trim() === "") return <br key={i} />;
    return <p key={i} className="mb-1 text-gray-300">{line}</p>;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-400 mb-2">🌟 Rites of Passage Ceremony Generator</h1>
          <p className="text-gray-400">Sacred ceremony scripts for life&apos;s great transitions</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-blue-300">🎭 Configure Ceremony</h2>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type of Rite</label>
              <select value={riteType} onChange={(e) => setRiteType(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500">
                {riteTypes.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Cultural Tradition</label>
              <input value={culture} onChange={(e) => setCulture(e.target.value)} placeholder="e.g., Celtic, Native American, Universal" className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Specific Details (optional)</label>
              <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder="Names, ages, specific symbols, location, any personal elements to include..." className="w-full bg-gray-900/70 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 resize-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={handleGenerate} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Crafting Ceremony..." : "✦ Generate Ceremony Script"}
            </button>
          </div>
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-blue-300 mb-4">📜 Ceremony Script</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap overflow-auto max-h-[600px]">{render(output)}</div> : <div className="flex items-center justify-center h-64 text-gray-500"><p>Your ceremony script will appear here...</p></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
