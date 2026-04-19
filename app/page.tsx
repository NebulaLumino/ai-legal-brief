'use client';

import { useState } from 'react';

export default function LegalBriefPage() {
  const [caseType, setCaseType] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [facts, setFacts] = useState('');
  const [documentType, setDocumentType] = useState('brief');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseType.trim() || !facts.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caseType, jurisdiction, facts, documentType }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate document. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-slate-400/30 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-3xl">⚖️</span>
          <div>
            <h1 className="text-xl font-bold text-slate-300">Legal Brief & Motion Writer</h1>
            <p className="text-xs text-gray-400">AI-powered legal document drafting assistant</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-slate-400/20 rounded-2xl p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-300">Case Type / Legal Matter</label>
              <input
                type="text"
                value={caseType}
                onChange={(e) => setCaseType(e.target.value)}
                placeholder="e.g. Contract breach, Employment discrimination"
                className="bg-gray-800 border border-slate-400/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-400/50"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-300">Jurisdiction</label>
              <input
                type="text"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                placeholder="e.g. Federal 9th Circuit, NY State Supreme Court"
                className="bg-gray-800 border border-slate-400/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-400/50"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300">Key Facts & Circumstances</label>
            <textarea
              value={facts}
              onChange={(e) => setFacts(e.target.value)}
              placeholder="Describe the key facts, parties involved, relevant dates, and circumstances of the legal matter..."
              rows={5}
              className="bg-gray-800 border border-slate-400/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-slate-400/50 resize-y"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300">Document Type</label>
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="bg-gray-800 border border-slate-400/30 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-slate-400/50"
            >
              <option value="brief">Legal Brief (Argument Summary)</option>
              <option value="motion">Motion to Dismiss / Summary Judgment</option>
              <option value="memo">Legal Memorandum</option>
              <option value="pleading">Pleading / Complaint</option>
              <option value="response">Opposition / Response Brief</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-slate-600 hover:bg-slate-500 disabled:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Drafting Document…' : '📋 Generate Legal Document'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-slate-400/20 rounded-2xl p-6">
            <h2 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider">Generated Legal Document</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </main>
    </div>
  );
}
