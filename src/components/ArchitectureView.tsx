import React, { useState } from 'react';
import { NOVEL_PROPOSALS } from '../data/researchContent';

const TILED_VISUAL_IMG =
  '/src/assets/images/tiled_cooperative_pipeline_visual_1796940967878.jpg';

const PIPELINE_STAGES = [
  {
    stage: '01. Frustum & Occlusion Culling',
    owner: 'Primary (GPU 0) or CPU',
    payload: 'Draw indirect list (~0.4 MB)',
    rationale: 'Tightly coupled to camera state; avoids cross-GPU visibility divergence.',
  },
  {
    stage: '02. Cascade Shadow Atlases',
    owner: 'Secondary (GPU 1) / Split',
    payload: 'Depth atlas (~4–8 MB via async DMA)',
    rationale: 'Depth-only pass with minimal input state and compact return footprint.',
  },
  {
    stage: '03. Primary Deferred / Forward Shading',
    owner: 'Tile-Distributed (GPU 0 + GPU 1)',
    payload: 'AP-SCT packed tile color (3.5–7 MB)',
    rationale: '8×6 LPT complexity scheduling avoids raw G-buffer cross-PCIe readback.',
  },
  {
    stage: '04. Half-Res Diffuse GI & Reflections',
    owner: 'Secondary (GPU 1) via FTRO',
    payload: 'Downsampled depth/normal -> irradiance (~2.8 MB)',
    rationale: 'Low spatial frequency tolerates 1-frame async reprojection on GPU 0.',
  },
  {
    stage: '05. Temporal Anti-Aliasing (TAA)',
    owner: 'Primary (GPU 0) — Mandatory',
    payload: '0 MB PCIe (Local GP102 VRAM)',
    rationale: 'Prevents temporal history ping-ponging across PCIe Gen 3.',
  },
  {
    stage: '06. Tone Mapping & Swapchain Present',
    owner: 'Primary (GPU 0) — Mandatory',
    payload: 'Direct Display Engine Output',
    rationale: 'Display-attached adapter presents without extra cross-adapter copy.',
  },
];

const MEMORY_TIERS = [
  {
    tier: 'Tier A · Replicated Hot Core',
    residency: 'Mirrored in GPU 0 + GPU 1 VRAM',
    budget: '0.8 – 1.8 GB',
    contents: 'Visible vertex/index buffers, global light clusters, material descriptor tables, core shaders.',
  },
  {
    tier: 'Tier B · Capacity-Aware Residency',
    residency: 'Per-GPU Frustum / Tile Scoped',
    budget: 'Up to local VRAM cap (e.g. 8–11 GB)',
    contents: 'High-resolution PBR albedo/normal mipmaps; LRRM applies +1 LOD bias on lower-VRAM secondary GPUs.',
  },
  {
    tier: 'Tier C · Host DDR3 Staging Pool',
    residency: '192 GB DDR3 ECC + PCIe NVMe',
    budget: '16 – 64 GB host-pinned ring + cache',
    contents: 'Pre-decoded asset streaming cache and NUMA-pinned double-buffered cross-vendor DMA staging rings.',
  },
];

export const ArchitectureView: React.FC = () => {
  const [selectedProposalId, setSelectedProposalId] = useState<string>(NOVEL_PROPOSALS[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const selectedProposal =
    NOVEL_PROPOSALS.find((p) => p.id === selectedProposalId) ?? NOVEL_PROPOSALS[0];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          System Topology · Logical Memory Tiering · Five Architectural Proposals
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold text-slate-950">
          VORTEX MESH System Architecture & Novel Proposals
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Decouples vendor-specific graphics contexts under a unified Render Graph orchestrator,
          bridging independent Vulkan 1.3 or DX12 NLDA queues via NUMA-pinned staging rings and
          five specialized scheduling and transport mechanisms.
        </p>
      </div>

      {/* System Block Diagram (SVG) + Tiled Visual */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-950 font-sans">
            Central Orchestration & Cross-Vendor Bridge Diagram
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Independent per-vendor device contexts avoid VK_KHR_device_group single-vendor lock-in.
          </p>

          <div className="mt-5 overflow-x-auto">
            <svg
              viewBox="0 0 680 370"
              className="w-full min-w-[540px] h-auto"
              role="img"
              aria-label="VORTEX MESH system architecture block diagram"
            >
              {/* Render Graph Box */}
              <rect x="40" y="16" width="600" height="54" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="340" y="39" textAnchor="middle" className="fill-slate-900 text-[13px] font-semibold">
                Application Engine & Render Graph DAG
              </text>
              <text x="340" y="57" textAnchor="middle" className="fill-slate-500 text-[11px]">
                Scene Visibility · Material Descriptors · Frame Deadline D (ms)
              </text>

              <line x1="340" y1="70" x2="340" y2="94" stroke="#64748B" strokeWidth="1.5" />

              {/* Central Orchestrator */}
              <rect x="40" y="94" width="600" height="122" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
              <text x="340" y="116" textAnchor="middle" className="fill-blue-950 text-[13px] font-semibold">
                VORTEX MESH Central Orchestration Runtime
              </text>

              {/* Submodules */}
              <rect x="58" y="130" width="176" height="40" rx="4" fill="#FFFFFF" stroke="#BFDBFE" />
              <text x="146" y="148" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                Capability Profiler
              </text>
              <text x="146" y="162" textAnchor="middle" className="fill-slate-500 text-[10px]">
                Roofline · VRAM · Thermal
              </text>

              <rect x="252" y="130" width="176" height="40" rx="4" fill="#FFFFFF" stroke="#BFDBFE" />
              <text x="340" y="148" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                LPT Tile & DAG Scheduler
              </text>
              <text x="340" y="162" textAnchor="middle" className="fill-slate-500 text-[10px]">
                8×6 EMA Cost Map
              </text>

              <rect x="446" y="130" width="176" height="40" rx="4" fill="#FFFFFF" stroke="#BFDBFE" />
              <text x="534" y="148" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                DPBG Gatekeeper
              </text>
              <text x="534" y="162" textAnchor="middle" className="fill-slate-500 text-[10px]">
                PCIe Break-Even Guard
              </text>

              {/* LRRM */}
              <rect x="58" y="178" width="564" height="28" rx="4" fill="#FFFFFF" stroke="#BFDBFE" />
              <text x="340" y="196" textAnchor="middle" className="fill-slate-800 text-[11px] font-medium">
                Logical Resource & Residency Manager (LRRM) · NUMA-Pinned DDR3 Staging Rings
              </text>

              {/* Bus Links */}
              <line x1="167" y1="216" x2="167" y2="254" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="512" y1="216" x2="512" y2="254" stroke="#0891B2" strokeWidth="2" />
              <line
                x1="295"
                y1="305"
                x2="385"
                y2="305"
                stroke="#D97706"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <text x="340" y="295" textAnchor="middle" className="fill-amber-700 text-[10px] font-mono">
                AP-SCT DMA
              </text>

              {/* GPU 0 */}
              <rect x="40" y="254" width="255" height="100" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="167" y="276" textAnchor="middle" className="fill-blue-900 text-[12px] font-semibold">
                Primary Node (GPU 0 · GTX 1080 Ti)
              </text>
              <text x="167" y="296" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Primary Display & Swapchain Owner
              </text>
              <text x="167" y="314" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Assigned High-Cost Tiles + TAA History
              </text>
              <text x="167" y="332" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Final Tile Composition & Present
              </text>

              {/* GPU 1 */}
              <rect x="385" y="254" width="255" height="100" rx="6" fill="#FFFFFF" stroke="#0891B2" strokeWidth="1.5" />
              <text x="512" y="276" textAnchor="middle" className="fill-cyan-900 text-[12px] font-semibold">
                Secondary Node (GPU 1 · Heterogeneous)
              </text>
              <text x="512" y="296" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Headless Offscreen VkDevice / D3D12
              </text>
              <text x="512" y="314" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Cooperative Tiles or Half-Res FTRO GI
              </text>
              <text x="512" y="332" textAnchor="middle" className="fill-slate-600 text-[11px]">
                • Async Copy-Queue AP-SCT Readback
              </text>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white">
            {!imgFailed ? (
              <img
                src={TILED_VISUAL_IMG}
                alt="Scientific visualization of adaptive screen-space tile partitioning with non-uniform rectangular subdivisions"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full min-h-[260px] object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[260px] items-center justify-center bg-slate-100 p-6 text-xs text-slate-500">
                Adaptive Screen-Space Tile Partitioning Visualization
              </div>
            )}
          </div>
          <p className="mt-2.5 text-xs text-slate-500 italic">
            Fig. 2 — Non-uniform complexity distribution motivates capability-weighted tile scheduling rather than static 50/50 split-frame rendering.
          </p>
        </div>
      </section>

      {/* Five Novel Architectural Proposals Explorer */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-slate-950">
          Five Novel Architectural Proposals
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Select a proposal to inspect its mathematical basis, implementation blueprint, PCIe overhead, bottlenecks, and validation experiment.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {NOVEL_PROPOSALS.map((prop) => {
            const active = prop.id === selectedProposal.id;
            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => setSelectedProposalId(prop.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {prop.code}: {prop.id.toUpperCase()}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-mono text-blue-700">
                {selectedProposal.code} · {selectedProposal.feasibilityTier}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-slate-950">
                {selectedProposal.title}
              </h3>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                <span className="font-semibold text-slate-950">Underlying Concept: </span>
                {selectedProposal.concept}
              </p>
              <p>
                <span className="font-semibold text-slate-950">Mathematical Foundation: </span>
                <span className="font-mono text-xs text-slate-800">
                  {selectedProposal.mathFoundation}
                </span>
              </p>
              <p>
                <span className="font-semibold text-slate-950">Implementation: </span>
                {selectedProposal.implementation}
              </p>
              <p>
                <span className="font-semibold text-slate-950">Difference from Existing Approaches: </span>
                {selectedProposal.differenceFromPrior}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-3.5 text-xs leading-relaxed">
            <div>
              <p className="font-semibold text-slate-900">Required Hardware Capabilities</p>
              <p className="mt-0.5 text-slate-700">{selectedProposal.hardwareRequired}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Estimated Communication Overhead</p>
              <p className="mt-0.5 text-slate-700">{selectedProposal.commOverhead}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Potential Bottlenecks</p>
              <p className="mt-0.5 text-slate-700">{selectedProposal.bottlenecks}</p>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-900">Validation Experiment</p>
              <p className="mt-0.5 text-slate-700">{selectedProposal.validationExperiment}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline Ownership & Memory Tiering */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-950 font-sans">
            Cooperative Rendering Pipeline Stage Ownership
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2.5 pr-3">Pipeline Stage</th>
                  <th className="py-2.5 pr-3">Assigned Node</th>
                  <th className="py-2.5 pr-3">PCIe Payload</th>
                  <th className="py-2.5">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {PIPELINE_STAGES.map((row) => (
                  <tr key={row.stage}>
                    <td className="py-3 pr-3 font-medium text-slate-950">{row.stage}</td>
                    <td className="py-3 pr-3 font-mono text-blue-800">{row.owner}</td>
                    <td className="py-3 pr-3 font-mono tabular-nums">{row.payload}</td>
                    <td className="py-3">{row.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-950 font-sans">
            Logical Resource & Residency Tiers (LRRM)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            VORTEX MESH separates logical asset tracking from physical VRAM—never assuming shared VRAM over PCIe.
          </p>
          <div className="mt-4 space-y-4">
            {MEMORY_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="rounded-md border border-slate-200 bg-slate-50 p-4 text-xs"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-950">{tier.tier}</span>
                  <span className="font-mono tabular-nums text-slate-500">{tier.budget}</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-blue-700">{tier.residency}</p>
                <p className="mt-1.5 leading-relaxed text-slate-700">{tier.contents}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
