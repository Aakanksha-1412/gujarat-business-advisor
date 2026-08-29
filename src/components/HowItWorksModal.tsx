import React from 'react';
import { X, Layers, Cpu, Landmark, Sparkles, CheckCircle2, ShieldCheck, Database } from 'lucide-react';
import { Language } from '../types';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF9F6] rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-white rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#2D5A27] text-white flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                System Architecture & Methodology
              </h3>
              <p className="text-xs text-stone-600">
                Problem Statement P11 — Hybrid RAG & Deterministic Financial Framework
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-stone-700">
          {/* Conceptual Architecture Diagram */}
          <div className="bg-stone-900 text-white p-4 rounded-xl font-mono text-[11px] leading-relaxed border border-stone-800">
            <div className="text-[#F27D26] font-bold mb-2">// P11 CONCEPTUAL EXECUTION PIPELINE</div>
            <div>USER INPUT (District, Taluka, Village, Margin Capital, Business, Lang)</div>
            <div className="text-emerald-400 font-bold">  ↓ [1. RAG Layer]</div>
            <div>Retrieve Gujarat District Clusters + Village Infrastructure + Business Benchmarks</div>
            <div className="text-[#F27D26] font-bold">  ↓ [2. Deterministic Financial Rules Engine (Non-LLM)]</div>
            <div>Project Cost = Capital / 0.10 | Loan = 90% | Scheme: Micro vs Term Loan</div>
            <div className="text-emerald-400 font-bold">  ↓ [3. Gemini Generative Synthesis]</div>
            <div>Generate 6 Feasibility Components (Reach, Opportunity, SWOT, Threats, Competitors, Pricing)</div>
            <div className="text-amber-400 font-bold">  ↓ [4. Output Engine]</div>
            <div>Interactive Dashboard, Amortization Schedule & Multilingual Export</div>
          </div>

          {/* 4 Pillars Breakdown */}
          <div className="space-y-3">
            <div className="bg-white border border-stone-200 border-l-4 border-l-[#2D5A27] p-4 rounded-lg shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#2D5A27] mb-1">
                <Database className="w-4 h-4 text-[#2D5A27]" />
                <span>1. Gujarat Rural Enterprise Knowledge Base (RAG)</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                Contains verified micro-data across Gujarat districts (e.g. Anand dairy cooperatives, Surat textile ancillary units, Kheda agro-processing). The knowledge retriever feeds exact local demographics and supply constraints into the analysis context.
              </p>
            </div>

            <div className="bg-white border border-stone-200 border-l-4 border-l-[#F27D26] p-4 rounded-lg shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#F27D26] mb-1">
                <Landmark className="w-4 h-4 text-[#F27D26]" />
                <span>2. Deterministic Financial Rules Engine (Mathematical Integrity)</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                Calculations are 100% deterministic TypeScript formulas to prevent AI hallucination:
                <br />
                • Available Margin Capital = 10% own equity
                <br />
                • Feasible Project Cost = Available Margin Capital / 0.10
                <br />
                • Maximum Loan = 90% of Project Cost
                <br />
                • &lt; ₹1.4 Lakh: Micro Finance Scheme (6.5% interest, 3 years, 3 mo moratorium)
                <br />
                • ₹1.4 Lakh – ₹50 Lakh: Term Loan Scheme (8% interest, 7 years, 6 mo moratorium)
              </p>
            </div>

            <div className="bg-white border border-stone-200 border-l-4 border-l-stone-600 p-4 rounded-lg shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-stone-900 mb-1">
                <Cpu className="w-4 h-4 text-stone-700" />
                <span>3. Gemini 3.7 Intelligence Synthesis</span>
              </div>
              <p className="text-stone-600 leading-relaxed">
                Synthesizes the 6 mandatory qualitative feasibility deliverables: Market Reach, Opportunity Analysis, 4-Quadrant SWOT, Threat Identification, Competitor Mapping, and Product Pricing.
              </p>
            </div>

            <div className="bg-white border border-stone-200 border-l-4 border-l-[#2D5A27] p-4 rounded-lg shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#2D5A27] mb-1">
                <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
                <span>4. Prototype Standards & Extension Capability</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                Designed to easily scale to all 33 districts of Gujarat and broader states. Includes strict safety notices: loan approvals require formal bank appraisal at the Lead Bank or DIC.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-white rounded-b-xl text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#2D5A27] hover:brightness-110 text-white rounded transition-colors cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
