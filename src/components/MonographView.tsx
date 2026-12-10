import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  MONOGRAPH_SECTIONS,
  REFERENCES,
  VALIDATION_MATRIX,
} from '../data/researchContent';
import type { AppView } from './TopBar';

interface MonographViewProps {
  onNavigate: (view: AppView) => void;
}

const HERO_IMG = '/src/assets/images/vortex_mesh_architecture_hero_1796940967980.jpg';

export const MonographView: React.FC<MonographViewProps> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 pb-10 border-b border-slate-200">
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500">
              Technical Monograph · Heterogeneous Multi-GPU Rendering · 2026
            </p>
            <h1
              className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              VORTEX MESH: Cooperative Rendering Across Asymmetric GPUs
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700">
              A mathematically grounded investigation into unifying GPUs of different vendors,
              architectures, and VRAM capacities into a single deadline-consistent rendering system
              without relying on identical-SKU AFR or mythical VRAM pooling.
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5 text-sm text-slate-700 space-y-1.5">
              <p>
                <span className="font-semibold text-slate-950">Lead Architect & Author:</span>{' '}
                Ilija Veljkovic
              </p>
              <p>
                <span className="font-semibold text-slate-950">Full Funding & Hardware Sponsor:</span>{' '}
                Vortex Systems (100% financial endowment & ML350p Gen8 laboratory hardware)
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>Open Math Simulator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('github')}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>Inspect GitHub README & Seals</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white">
            {!heroImgFailed ? (
              <img
                src={HERO_IMG}
                alt="Isometric architectural illustration of VORTEX MESH heterogeneous multi-GPU cooperative interconnect over dual-socket PCIe Gen 3"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full min-h-[280px] object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-slate-100 p-8 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  VORTEX MESH Dual-Socket PCIe Gen3 Topology
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  GTX 1080 Ti Primary Node · Cooperative Secondary Compute Node
                </p>
              </div>
            )}
          </div>
          <p className="mt-2.5 text-xs text-slate-500 italic">
            Fig. 1 — Heterogeneous multi-GPU workstation topology coupling distinct GPU architectures across dual-socket PCIe Gen3 root complexes.
          </p>
        </div>
      </section>

      {/* Full-Width 4-Column Institutional Provenance Strip */}
      <section
        aria-label="Research provenance summary"
        className="grid grid-cols-1 gap-6 border-b border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <p className="text-xs font-medium text-slate-500">Principal Investigator</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">Ilija Veljkovic</p>
          <p className="mt-1 text-xs text-slate-600">
            Architecture, scheduling math & testbed design
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Financial & Hardware Sponsor</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">Vortex Systems</p>
          <p className="mt-1 text-xs text-slate-600">
            100% funded research capital & server rig
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Primary Lab Platform</p>
          <p className="mt-1 text-lg font-semibold text-slate-950 font-mono tabular-nums">
            ML350p Gen8 · GP102
          </p>
          <p className="mt-1 text-xs text-slate-600">
            2× Xeon E5-2697 v2 · 192 GB DDR3 · GTX 1080 Ti
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Scientific Standard</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">Zero Fabricated Data</p>
          <p className="mt-1 text-xs text-slate-600">
            Analytical models separated from unverified claims
          </p>
        </div>
      </section>

      {/* Asymmetric Reading Canvas: Sticky TOC + Full 17-Section Paper */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-950 font-sans">
              Monograph Contents
            </h2>
            <ol className="mt-4 space-y-1.5 text-xs">
              {MONOGRAPH_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="flex items-baseline gap-2.5 rounded py-1 px-1.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700"
                  >
                    <span className="font-mono tabular-nums text-slate-400">
                      {sec.number}
                    </span>
                    <span>{sec.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <main className="lg:col-span-9 space-y-14">
          {MONOGRAPH_SECTIONS.map((sec) => (
            <article
              key={sec.id}
              id={sec.id}
              className="scroll-mt-24 border-b border-slate-200 pb-12 last:border-b-0"
            >
              <p className="text-xs font-mono tabular-nums text-blue-700">
                Section {sec.number}
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-slate-950 sm:text-3xl">
                {sec.title}
              </h2>
              <p className="mt-2 max-w-[70ch] text-sm font-medium text-slate-500">
                {sec.summary}
              </p>

              <div className="mt-5 max-w-[70ch] space-y-4 text-[15px] leading-[1.72] text-slate-800">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {sec.equation && (
                <div className="mt-6 max-w-[70ch] rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold text-slate-500">
                    {sec.equation.label}
                  </p>
                  <p className="mt-2 overflow-x-auto font-mono text-sm font-semibold text-slate-950">
                    {sec.equation.formula}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {sec.equation.note}
                  </p>
                </div>
              )}

              {sec.codeBlock && (
                <div className="mt-6 max-w-[72ch] overflow-hidden rounded-lg border border-slate-200 bg-slate-950 text-slate-100">
                  <div className="border-b border-slate-800 px-4 py-2.5 text-xs font-mono text-slate-400">
                    {sec.codeBlock.title}
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{sec.codeBlock.code}</code>
                  </pre>
                </div>
              )}

              {sec.table && (
                <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top ${
                                cIdx === 0 ? 'font-medium text-slate-950 whitespace-nowrap' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Contextual Interactive Jump Links for Key Sections */}
              {sec.id === 'proposals' && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('architecture')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>Explore all 5 formal proposals in the Architecture View</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              {sec.id === 'hardware' && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('hardware')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>Inspect ML350p Gen8 NUMA topology & 4-Phase Roadmap</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              {sec.id === 'limitations-risks' && (
                <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Classification</th>
                        <th className="px-4 py-3">Mechanism / Claim</th>
                        <th className="px-4 py-3">Critical Assessment</th>
                        <th className="px-4 py-3">Evidence Tier</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {VALIDATION_MATRIX.map((row) => (
                        <tr key={row.subject}>
                          <td className="px-4 py-3 font-medium text-slate-950 whitespace-nowrap">
                            {row.category}
                          </td>
                          <td className="px-4 py-3 font-medium text-slate-900">
                            {row.subject}
                          </td>
                          <td className="px-4 py-3 text-xs leading-relaxed">
                            {row.assessment}
                          </td>
                          <td className="px-4 py-3 text-xs font-mono text-slate-500">
                            {row.evidenceTier}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sec.id === 'references' && (
                <ol className="mt-6 space-y-3 text-sm text-slate-700">
                  {REFERENCES.map((ref) => (
                    <li
                      key={ref.id}
                      className="flex flex-col gap-1 rounded-md border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <div>
                        <span className="mr-2 font-mono text-xs tabular-nums text-slate-400">
                          [{ref.id}]
                        </span>
                        <span className="font-medium text-slate-900">{ref.citation}</span>{' '}
                        <span className="text-slate-600">{ref.venue}</span>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-blue-700 hover:underline"
                      >
                        <span>Source</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </main>
      </div>
    </div>
  );
};
