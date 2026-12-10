import React, { useState } from 'react';
import { Check, Copy, Download, ShieldCheck } from 'lucide-react';
import readmeRaw from '../../README.md?raw';
import { RESEARCH_CERTIFICATES } from '../data/researchContent';

interface GithubCertificatesViewProps {
  onDownloadReadme: () => void;
}

export const GithubCertificatesView: React.FC<GithubCertificatesViewProps> = ({
  onDownloadReadme,
}) => {
  const [copied, setCopied] = useState(false);
  const [previewTab, setPreviewTab] = useState<'summary' | 'raw'>('summary');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(readmeRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Header & Credits */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          GitHub Repository Publication Package · Institutional Provenance
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold text-slate-950">
          VORTEX MESH Provenance Certificates & GitHub README Studio
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
          Authored and architected by <strong className="text-slate-950">Ilija Veljkovic</strong>.{' '}
          <strong className="text-slate-950">Vortex Systems</strong> fully funded the entire research
          program and supplied all capital and physical hardware—including the HP ProLiant ML350p
          Gen8 dual-Xeon server, 192 GB DDR3 ECC memory, NVIDIA GTX 1080 Ti 11 GB, NVMe storage,
          and secondary heterogeneous test GPUs.
        </p>
      </div>

      {/* Official Vortex Systems Research Certificates */}
      <section aria-label="Research provenance certificates">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">
              Vortex Systems Institutional Certificates & Audit Seals
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Formal institutional provenance, financial endowment, hardware qualification, and empirical integrity attestations.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            4 Active Provenance Records · Lead PI: Ilija Veljkovic
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {RESEARCH_CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="relative flex flex-col justify-between rounded-lg border border-slate-300 bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-700">
                      {cert.id}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-950 font-sans">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500">{cert.subtitle}</p>
                  </div>

                  {/* Institutional Archival Vector Seal */}
                  <div className="shrink-0 flex flex-col items-center">
                    <svg
                      viewBox="0 0 64 64"
                      className="h-14 w-14 text-blue-800"
                      aria-hidden="true"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="#EFF6FF"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.75"
                        strokeDasharray="3 2"
                      />
                      <path
                        d="M22 32l6.5 6.5L42 25"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-700">{cert.scope}</p>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-[11px]">
                <div>
                  <dt className="text-slate-500">Issued By</dt>
                  <dd className="font-medium text-slate-900">{cert.issuedBy}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Recipient / Scope</dt>
                  <dd className="font-medium text-slate-900">{cert.recipient}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Year</dt>
                  <dd className="font-mono text-slate-800">{cert.date}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Attestation Key</dt>
                  <dd className="font-mono text-slate-800">{cert.verificationHash}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* GitHub README.md Export Studio */}
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-950 font-sans">
              GitHub Repository README.md
            </h2>
            <p className="text-xs text-slate-500">
              Complete 17-section monograph, badges, Ilija Veljkovic credits, Vortex Systems sponsorship, and certificate registry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setPreviewTab('summary')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  previewTab === 'summary'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                GitHub Card Preview
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('raw')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  previewTab === 'raw'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Raw Markdown Source
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                  <span>Copied Markdown</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy README.md</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onDownloadReadme}
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download README.md</span>
            </button>
          </div>
        </div>

        {previewTab === 'summary' ? (
          <div className="p-6 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
              <h3
                className="text-2xl font-semibold text-slate-950"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                VORTEX MESH
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                A Heterogeneous Multi-GPU Cooperative Rendering Architecture
              </p>
              <p className="mt-3 text-xs text-slate-600">
                Lead Principal Investigator & Architect: <strong>Ilija Veljkovic</strong> · Full
                Funding & Hardware Sponsorship: <strong>Vortex Systems</strong>
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2 font-mono text-[11px]">
                <span className="rounded bg-blue-700 px-2.5 py-1 text-white">
                  Lead Author · Ilija Veljkovic
                </span>
                <span className="rounded bg-cyan-700 px-2.5 py-1 text-white">
                  Fully Funded By · Vortex Systems
                </span>
                <span className="rounded bg-slate-800 px-2.5 py-1 text-white">
                  Lab Node · ML350p Gen8 + GTX 1080 Ti
                </span>
                <span className="rounded bg-blue-800 px-2.5 py-1 text-white">
                  Vulkan 1.3 · DX12 NLDA · CUDA
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
              <div className="rounded-md border border-slate-200 p-4">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <ShieldCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Full Paper Included</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  All 17 sections, mathematical equations, pseudocode, hardware tables, and 15
                  verified academic references are embedded directly in{' '}
                  <code className="font-mono">/README.md</code>.
                </p>
              </div>
              <div className="rounded-md border border-slate-200 p-4">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <ShieldCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Attribution & Endowment</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Prominently credits Ilija Veljkovic as architect and explicitly documents 100%
                  funding and server hardware provisioning by Vortex Systems.
                </p>
              </div>
              <div className="rounded-md border border-slate-200 p-4">
                <div className="flex items-center gap-2 font-semibold text-slate-950">
                  <ShieldCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Ready to Push to GitHub</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Clean GitHub-Flavored Markdown with LaTeX math, ASCII architecture diagrams,
                  shields.io badges, and certificate tables.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-h-[560px] overflow-auto bg-slate-950 p-5">
            <pre className="font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
              {readmeRaw}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
};
