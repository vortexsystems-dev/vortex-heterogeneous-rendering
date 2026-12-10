import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/researchContent';

const LAB_IMG = '/src/assets/images/ml350p_gen8_workstation_rig_1796940967884.jpg';

const HARDWARE_SPECS = [
  {
    component: 'Server Chassis & Board',
    spec: 'HP ProLiant ML350p Gen8',
    detail: 'Dual-socket LGA 2011; up to 9 PCIe slots (8× PCIe 3.0, 1× PCIe 2.0) across CPU 0 & CPU 1.',
  },
  {
    component: 'Processors (Dual Socket)',
    spec: '2× Intel Xeon E5-2697 v2',
    detail: '24 Cores / 48 Threads total, 2.7 GHz base / 3.5 GHz turbo, 40 PCIe 3.0 lanes/CPU, 8.0 GT/s QPI.',
  },
  {
    component: 'System RAM',
    spec: '192 GB DDR3 ECC RAM',
    detail: 'NUMA-partitioned quad-channel banks; serves as Tier-C asset cache & pinned staging rings.',
  },
  {
    component: 'Primary GPU',
    spec: 'NVIDIA GeForce GTX 1080 Ti (11 GB)',
    detail: 'Pascal GP102, 3584 CUDA cores, ~11.34 TFLOPS FP32, 484 GB/s GDDR5X (352-bit), PCIe 3.0 x16.',
  },
  {
    component: 'Storage Subsystem',
    spec: 'PCIe-based NVMe SSD (AIC)',
    detail: 'High-speed streaming into 192 GB DDR3 host cache via Linux io_uring / DirectStorage-equivalent.',
  },
  {
    component: 'Operating System Target',
    spec: 'Linux (Kernel 6.x) / Windows 11*',
    detail: '*Xeon E5-2697 v2 lacks official Win 11 CPU whitelist; Linux recommended for libnuma & dual-ICD Vulkan.',
  },
];

const API_COMPATIBILITY = [
  {
    api: 'Vulkan 1.3 (Cross-Vendor)',
    gp102Support: 'Full Support',
    crossVendor: 'Via external_memory_fd + external_semaphore (Host Ring)',
    notes: 'Recommended primary API for VORTEX MESH on Linux & Windows.',
  },
  {
    api: 'DirectX 12 Explicit NLDA',
    gp102Support: 'FL 12_1 (Tier 2 Binding)',
    crossVendor: 'Native D3D12_HEAP_FLAG_SHARED_CROSS_ADAPTER',
    notes: 'Windows-only; cross-adapter heaps force linear row-major layouts (no DCC).',
  },
  {
    api: 'NVIDIA CUDA',
    gp102Support: 'Compute Capability 6.1',
    crossVendor: 'NVIDIA-only (Cannot schedule AMD/Intel GPUs)',
    notes: 'Useful for CUDA-to-Vulkan interop experiments on NVIDIA-only pairs, not heterogeneous vendors.',
  },
  {
    api: 'OpenCL 3.0',
    gp102Support: 'Supported (Compute-only)',
    crossVendor: 'Multi-platform contexts possible, no native raster pipeline',
    notes: 'Suitable for Phase 1 compute probing, inferior to Vulkan for unified graphics+compute.',
  },
];

export const HardwareRoadmapView: React.FC = () => {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const activePhase = ROADMAP_PHASES[activePhaseIdx];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Vortex Systems Provisioned Laboratory Node · 24-Week Implementation Plan
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold text-slate-950">
          Experimental Hardware Testbed & Engineering Roadmap
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Hardware architecture, dual-socket NUMA PCIe constraints, Pascal GP102 compatibility, and
          the four-phase engineering schedule funded and equipped by Vortex Systems.
        </p>
      </div>

      {/* Hardware Rig Photo + Spec Table */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white">
            {!imgFailed ? (
              <img
                src={LAB_IMG}
                alt="HP ProLiant ML350p Gen8 experimental workstation showing dual Xeon heatsinks, DDR3 ECC banks, and NVIDIA GTX 1080 Ti"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full min-h-[260px] object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center bg-slate-100 p-6 text-xs text-slate-500">
                HP ProLiant ML350p Gen8 · Dual Xeon E5-2697 v2 · GTX 1080 Ti
              </div>
            )}
          </div>
          <p className="mt-2.5 text-xs text-slate-500 italic">
            Fig. 3 — Vortex Systems experimental platform: HP ProLiant ML350p Gen8 equipped with dual Xeon E5-2697 v2, 192 GB DDR3, and GTX 1080 Ti 11 GB.
          </p>
        </div>

        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-950 font-sans">
            Primary Experimental Platform Specifications
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Subsystem</th>
                  <th className="py-2.5 pr-3">Hardware</th>
                  <th className="py-2.5">Architectural Implication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {HARDWARE_SPECS.map((row) => (
                  <tr key={row.component}>
                    <td className="py-3 pr-3 font-medium text-slate-900 whitespace-nowrap">
                      {row.component}
                    </td>
                    <td className="py-3 pr-3 font-mono text-slate-950 whitespace-nowrap">
                      {row.spec}
                    </td>
                    <td className="py-3 leading-relaxed">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dual-Socket NUMA Topology + GP102 Constraints */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-6 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-950 font-sans">
            ML350p Gen8 Dual-Socket PCIe & QPI Topology
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Physical slot placement determines whether cooperative GPU transfers traverse the 8.0 GT/s QPI interconnect.
          </p>

          <div className="mt-4 overflow-x-auto">
            <svg
              viewBox="0 0 560 220"
              className="w-full min-w-[440px] h-auto"
              role="img"
              aria-label="Dual socket Xeon E5-2697 v2 NUMA and PCIe Gen3 slot topology"
            >
              {/* CPU 0 */}
              <rect x="20" y="20" width="220" height="74" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
              <text x="130" y="44" textAnchor="middle" className="fill-blue-950 text-[12px] font-semibold">
                NUMA Node 0 · Xeon E5-2697 v2
              </text>
              <text x="130" y="62" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                96 GB DDR3 ECC · 40 PCIe 3.0 Lanes
              </text>
              <text x="130" y="78" textAnchor="middle" className="fill-blue-700 text-[10px]">
                Controls PCIe Slots 1–4
              </text>

              {/* QPI Link */}
              <line x1="240" y1="57" x2="320" y2="57" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 3" />
              <text x="280" y="46" textAnchor="middle" className="fill-amber-700 text-[10px] font-mono">
                QPI 8.0 GT/s
              </text>
              <text x="280" y="74" textAnchor="middle" className="fill-amber-700 text-[9px] font-mono">
                +0.32 ms hop
              </text>

              {/* CPU 1 */}
              <rect x="320" y="20" width="220" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="430" y="44" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
                NUMA Node 1 · Xeon E5-2697 v2
              </text>
              <text x="430" y="62" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                96 GB DDR3 ECC · 40 PCIe 3.0 Lanes
              </text>
              <text x="430" y="78" textAnchor="middle" className="fill-slate-700 text-[10px]">
                Controls PCIe Slots 5–9
              </text>

              {/* Slots */}
              <line x1="130" y1="94" x2="130" y2="128" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="430" y1="94" x2="430" y2="128" stroke="#64748B" strokeWidth="1.5" />

              <rect x="20" y="128" width="220" height="72" rx="6" fill="#FFFFFF" stroke="#1D4ED8" />
              <text x="130" y="150" textAnchor="middle" className="fill-slate-950 text-[11px] font-semibold">
                Slot 1 (x16): GTX 1080 Ti (GPU 0)
              </text>
              <text x="130" y="168" textAnchor="middle" className="fill-slate-600 text-[10px]">
                Slot 3 (x16): Optimal Co-Located GPU 1
              </text>
              <text x="130" y="185" textAnchor="middle" className="fill-blue-700 text-[10px] font-mono">
                Same-Socket DMA (~12.3 GB/s)
              </text>

              <rect x="320" y="128" width="220" height="72" rx="6" fill="#FFFFFF" stroke="#94A3B8" />
              <text x="430" y="150" textAnchor="middle" className="fill-slate-950 text-[11px] font-semibold">
                Slot 6 & 8 (x16): Remote-Socket GPUs
              </text>
              <text x="430" y="168" textAnchor="middle" className="fill-slate-600 text-[10px]">
                Requires NP-DRSS NUMA Ring Pinning
              </text>
              <text x="430" y="185" textAnchor="middle" className="fill-amber-700 text-[10px] font-mono">
                Cross-QPI Penalty (~10.6 GB/s)
              </text>
            </svg>
          </div>
        </section>

        <section className="lg:col-span-6 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-950 font-sans">
            API & Pascal GP102 Compatibility Matrix
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Key platform realities: GP102 lacks hardware RT/Tensor units and runs FP16 at 1:64 rate; Gen8 BIOS lacks Resizable BAR.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2 pr-3">Framework / API</th>
                  <th className="py-2 pr-3">GP102 Tier</th>
                  <th className="py-2">Cross-Vendor Interop & Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {API_COMPATIBILITY.map((row) => (
                  <tr key={row.api}>
                    <td className="py-2.5 pr-3 font-medium text-slate-950 whitespace-nowrap">
                      {row.api}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-slate-800 whitespace-nowrap">
                      {row.gp102Support}
                    </td>
                    <td className="py-2.5">
                      <span className="font-medium text-slate-900">{row.crossVendor}.</span>{' '}
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 4-Phase Implementation Roadmap */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">
              Four-Phase Implementation Roadmap
            </h2>
            <p className="text-xs text-slate-500">
              Incremental 24-week engineering plan targeting reproducible C++20 / Vulkan 1.3 delivery.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
            {ROADMAP_PHASES.map((ph, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={ph.phase}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {ph.phase}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <p className="text-xs font-mono text-blue-700">
                {activePhase.phase} · {activePhase.timeline}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-slate-950">
                {activePhase.title}
              </h3>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">Core Deliverables</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
                {activePhase.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">Key Technologies</p>
              <p className="mt-1 text-xs font-mono text-slate-600">
                {activePhase.technologies.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-3.5 text-xs leading-relaxed">
            <div>
              <p className="font-semibold text-slate-900">Languages & APIs</p>
              <p className="mt-0.5 text-slate-700">{activePhase.languagesAndApis}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Important Algorithms</p>
              <p className="mt-0.5 text-slate-700">{activePhase.algorithms}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Testing Methodology</p>
              <p className="mt-0.5 text-slate-700">{activePhase.testingMethodology}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Expected Technical Difficulties</p>
              <p className="mt-0.5 text-slate-700">{activePhase.expectedDifficulties}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
