import React, { useMemo, useState } from 'react';
import {
  GPU_PROFILES,
  INTERCONNECT_PROFILES,
  simulateVortexMesh,
  type SchedulingStrategy,
  type SimulationInput,
  type WorkloadMode,
} from '../simulation/vortexMath';

const RESOLUTIONS = [
  { label: '1920 × 1080 (FHD)', width: 1920, height: 1080 },
  { label: '2560 × 1440 (QHD)', width: 2560, height: 1440 },
  { label: '3840 × 2160 (4K UHD)', width: 3840, height: 2160 },
];

const STRATEGIES: { id: SchedulingStrategy; label: string }[] = [
  { id: 'single-gpu', label: 'Single GPU' },
  { id: 'static-equal', label: 'Static 50/50' },
  { id: 'proportional-static', label: 'Proportional' },
  { id: 'vortex-mesh-adaptive', label: 'VORTEX MESH' },
];

const WORKLOAD_MODES: { id: WorkloadMode; label: string }[] = [
  { id: 'hybrid-sfr-tiles', label: 'Hybrid SFR Tiles (Color Readback)' },
  { id: 'async-shadow-gi-offload', label: 'FTRO Half-Res GI + Shadows' },
  { id: 'postprocess-temporal-split', label: 'Post-Process Stage Split' },
];

export const SimulatorView: React.FC = () => {
  const [input, setInput] = useState<SimulationInput>({
    primaryGpuId: 'gtx-1080-ti',
    secondaryGpuId: 'rx-580-8g',
    interconnectId: 'pcie3-x16-same-socket',
    strategy: 'vortex-mesh-adaptive',
    workloadMode: 'hybrid-sfr-tiles',
    resolutionWidth: 2560,
    resolutionHeight: 1440,
    baseFrameWorkMs: 18.0,
    serialFraction: 0.12,
    sceneSkew: 0.65,
    dmaOverlapFactor: 0.55,
    compressionRatio: 1.5,
  });

  const [hoveredTileIdx, setHoveredTileIdx] = useState<number | null>(null);

  const result = useMemo(() => simulateVortexMesh(input), [input]);

  // Build sweep curve across baseFrameWorkMs = 2..36 ms for Break-Even SVG chart
  const sweepData = useMemo(() => {
    const points: { workMs: number; single: number; equal: number; vortex: number }[] = [];
    for (let w = 2; w <= 36; w += 2) {
      const single = simulateVortexMesh({ ...input, baseFrameWorkMs: w, strategy: 'single-gpu' });
      const equal = simulateVortexMesh({ ...input, baseFrameWorkMs: w, strategy: 'static-equal' });
      const vortex = simulateVortexMesh({
        ...input,
        baseFrameWorkMs: w,
        strategy: 'vortex-mesh-adaptive',
      });
      points.push({
        workMs: w,
        single: single.predictedFrameTimeMs,
        equal: equal.predictedFrameTimeMs,
        vortex: vortex.predictedFrameTimeMs,
      });
    }
    return points;
  }, [input]);

  const maxChartY = Math.max(
    ...sweepData.map((p) => Math.max(p.single, p.equal, p.vortex)),
    20
  );

  const chartW = 640;
  const chartH = 230;
  const padL = 46;
  const padR = 16;
  const padT = 16;
  const padB = 34;

  const toX = (workMs: number) =>
    padL + ((workMs - 2) / 34) * (chartW - padL - padR);
  const toY = (ms: number) =>
    chartH - padB - (ms / maxChartY) * (chartH - padT - padB);

  const buildPolyline = (key: 'single' | 'equal' | 'vortex') =>
    sweepData.map((p) => `${toX(p.workMs).toFixed(1)},${toY(p[key]).toFixed(1)}`).join(' ');

  const timelineTotal = Math.max(result.predictedFrameTimeMs, result.singleGpuTimeMs, 1);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Analytical Performance & Communication Break-Even Console
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold text-slate-950">
          Heterogeneous Multi-GPU Scheduling Simulator
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Models Amdahl’s serial bounds, Roofline GPU capability weights, PCIe Gen 3.0 / QPI NUMA
          transfer latency, and VORTEX MESH break-even gating against the GTX 1080 Ti ML350p Gen8 baseline.
        </p>
      </div>

      {/* Asymmetric Split Console */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Control Column */}
        <aside className="lg:col-span-4 space-y-5 rounded-lg border border-slate-200 bg-white p-5">
          <div>
            <label htmlFor="primary-gpu" className="block text-xs font-semibold text-slate-700">
              Primary Display GPU (GPU 0)
            </label>
            <select
              id="primary-gpu"
              value={input.primaryGpuId}
              onChange={(e) => setInput((s) => ({ ...s, primaryGpuId: e.target.value }))}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {GPU_PROFILES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.vramGB} GB · {g.fp32Tflops} TFLOPS)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="secondary-gpu" className="block text-xs font-semibold text-slate-700">
              Secondary Cooperative GPU (GPU 1)
            </label>
            <select
              id="secondary-gpu"
              value={input.secondaryGpuId}
              onChange={(e) => setInput((s) => ({ ...s, secondaryGpuId: e.target.value }))}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {GPU_PROFILES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.vramGB} GB · {g.fp32Tflops} TFLOPS)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="interconnect" className="block text-xs font-semibold text-slate-700">
              PCIe & NUMA Socket Topology
            </label>
            <select
              id="interconnect"
              value={input.interconnectId}
              onChange={(e) => setInput((s) => ({ ...s, interconnectId: e.target.value }))}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {INTERCONNECT_PROFILES.map((ic) => (
                <option key={ic.id} value={ic.id}>
                  {ic.label} ({ic.effectiveBandwidthGBs} GB/s)
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700">
              Scheduling Strategy
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1">
              {STRATEGIES.map((st) => {
                const active = input.strategy === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setInput((s) => ({ ...s, strategy: st.id }))}
                    className={`rounded-md px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="workload-mode" className="block text-xs font-semibold text-slate-700">
              Pipeline Distribution Mode
            </label>
            <select
              id="workload-mode"
              value={input.workloadMode}
              onChange={(e) =>
                setInput((s) => ({ ...s, workloadMode: e.target.value as WorkloadMode }))
              }
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {WORKLOAD_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="resolution-select" className="block text-xs font-semibold text-slate-700">
              Target Viewport Resolution
            </label>
            <select
              id="resolution-select"
              value={`${input.resolutionWidth}x${input.resolutionHeight}`}
              onChange={(e) => {
                const [w, h] = e.target.value.split('x').map(Number);
                setInput((s) => ({ ...s, resolutionWidth: w, resolutionHeight: h }));
              }}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {RESOLUTIONS.map((r) => (
                <option key={r.label} value={`${r.width}x${r.height}`}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sliders */}
          <div className="space-y-4 border-t border-slate-200 pt-4">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-work" className="font-medium text-slate-700">
                  Reference Frame Work (GP102)
                </label>
                <span className="font-mono tabular-nums font-semibold text-slate-950">
                  {input.baseFrameWorkMs.toFixed(1)} ms
                </span>
              </div>
              <input
                id="slider-work"
                type="range"
                min={2}
                max={36}
                step={0.5}
                value={input.baseFrameWorkMs}
                onChange={(e) =>
                  setInput((s) => ({ ...s, baseFrameWorkMs: parseFloat(e.target.value) }))
                }
                className="mt-1 w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-serial" className="font-medium text-slate-700">
                  Amdahl Serial Fraction (f_s)
                </label>
                <span className="font-mono tabular-nums font-semibold text-slate-950">
                  {(input.serialFraction * 100).toFixed(0)}%
                </span>
              </div>
              <input
                id="slider-serial"
                type="range"
                min={0.05}
                max={0.4}
                step={0.01}
                value={input.serialFraction}
                onChange={(e) =>
                  setInput((s) => ({ ...s, serialFraction: parseFloat(e.target.value) }))
                }
                className="mt-1 w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-skew" className="font-medium text-slate-700">
                  Screen-Space Complexity Skew
                </label>
                <span className="font-mono tabular-nums font-semibold text-slate-950">
                  {(input.sceneSkew * 100).toFixed(0)}%
                </span>
              </div>
              <input
                id="slider-skew"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={input.sceneSkew}
                onChange={(e) =>
                  setInput((s) => ({ ...s, sceneSkew: parseFloat(e.target.value) }))
                }
                className="mt-1 w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-overlap" className="font-medium text-slate-700">
                  Async DMA Copy Overlap (η)
                </label>
                <span className="font-mono tabular-nums font-semibold text-slate-950">
                  {(input.dmaOverlapFactor * 100).toFixed(0)}%
                </span>
              </div>
              <input
                id="slider-overlap"
                type="range"
                min={0}
                max={0.75}
                step={0.05}
                value={input.dmaOverlapFactor}
                onChange={(e) =>
                  setInput((s) => ({ ...s, dmaOverlapFactor: parseFloat(e.target.value) }))
                }
                className="mt-1 w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="slider-comp" className="font-medium text-slate-700">
                  AP-SCT Transport Compression
                </label>
                <span className="font-mono tabular-nums font-semibold text-slate-950">
                  {input.compressionRatio.toFixed(1)}×
                </span>
              </div>
              <input
                id="slider-comp"
                type="range"
                min={1}
                max={2.5}
                step={0.1}
                value={input.compressionRatio}
                onChange={(e) =>
                  setInput((s) => ({ ...s, compressionRatio: parseFloat(e.target.value) }))
                }
                className="mt-1 w-full accent-blue-700"
              />
            </div>
          </div>
        </aside>

        {/* Main Analytical Viewport */}
        <div className="lg:col-span-8 space-y-6">
          {/* Status Banner (Text-First, Non-Hue-Only) */}
          <div className="rounded-lg border border-slate-200 bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-medium text-slate-900">
              {result.gatedToSingleGpu ? (
                <span className="text-amber-700">
                  ▲ Break-Even Gatekeeper Active — Frame cost below{' '}
                  {Number.isFinite(result.breakEvenComputeMs)
                    ? `${result.breakEvenComputeMs.toFixed(1)} ms`
                    : 'threshold'}
                  ; safely executed on Primary GPU 0 only.
                </span>
              ) : result.offloadBeneficial ? (
                <span className="text-blue-700">
                  ● Cooperative Multi-GPU Offload Beneficial —{' '}
                  {result.speedupVsSingle.toFixed(2)}× net speedup over Single GPU baseline.
                </span>
              ) : input.strategy === 'single-gpu' ? (
                <span className="text-slate-700">
                  ● Single-GPU Baseline Mode — 100% execution on {result.primaryGpu.name}.
                </span>
              ) : (
                <span className="text-rose-700">
                  ✖ Negative Multi-GPU Scaling — PCIe communication & imbalance exceed parallel gain (
                  {result.speedupVsSingle.toFixed(2)}×).
                </span>
              )}
            </div>
            <span className="font-mono tabular-nums text-xs text-slate-500">
              Amdahl Ceiling: {result.amdahlUpperBound.toFixed(2)}×
            </span>
          </div>

          {result.vramBottleNeckWarning && (
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900">
              <span className="font-semibold">Hardware Architecture Note:</span>{' '}
              {result.vramBottleNeckWarning}
            </div>
          )}

          {/* 4-Column Telemetry Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Predicted Frame Time</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-slate-950">
                {result.predictedFrameTimeMs.toFixed(2)}
                <span className="ml-1 text-xs font-normal text-slate-500">ms</span>
              </p>
              <p className="mt-1 font-mono tabular-nums text-xs text-slate-600">
                {result.predictedFps.toFixed(1)} FPS (Est.)
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Net Speedup vs GPU 0</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-slate-950">
                {result.speedupVsSingle.toFixed(2)}
                <span className="ml-1 text-xs font-normal text-slate-500">×</span>
              </p>
              <p className="mt-1 font-mono tabular-nums text-xs text-slate-600">
                Single: {result.singleGpuTimeMs.toFixed(2)} ms
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">PCIe Payload / Exposed</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-slate-950">
                {result.transferVolumeMB.toFixed(1)}
                <span className="ml-1 text-xs font-normal text-slate-500">MB</span>
              </p>
              <p className="mt-1 font-mono tabular-nums text-xs text-slate-600">
                +{result.effectiveExposedCommMs.toFixed(2)} ms exposed
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Break-Even Threshold</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-slate-950">
                {Number.isFinite(result.breakEvenComputeMs)
                  ? result.breakEvenComputeMs.toFixed(1)
                  : '∞'}
                <span className="ml-1 text-xs font-normal text-slate-500">ms</span>
              </p>
              <p className="mt-1 font-mono tabular-nums text-xs text-slate-600">
                Share: {result.primarySharePercent.toFixed(0)}% / {result.secondarySharePercent.toFixed(0)}%
              </p>
            </div>
          </div>

          {/* 8x6 Screen-Space Tile Partition Visualizer */}
          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-950 font-sans">
                  8×6 Screen-Space Tile Allocation Map
                </h2>
                <p className="text-xs text-slate-500">
                  Each cell displays relative shading complexity weight (1.00× = mean) and assigned GPU node.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <span className="h-3 w-3 rounded-sm bg-blue-700 inline-block" aria-hidden="true" />
                  GPU 0 ({result.primarySharePercent.toFixed(1)}%)
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <span className="h-3 w-3 rounded-sm bg-cyan-600 inline-block" aria-hidden="true" />
                  GPU 1 ({result.secondarySharePercent.toFixed(1)}%)
                </span>
              </div>
            </div>

            <div
              data-testid="tile-allocation-grid"
              className="mt-4 grid grid-cols-8 gap-1.5"
            >
              {result.tiles.map((tile, idx) => {
                const isGpu0 = tile.assignedGpu === 0;
                const highCost = tile.complexityWeight >= 1.2;
                const medCost = tile.complexityWeight >= 0.95 && tile.complexityWeight < 1.2;
                const bgClass = isGpu0
                  ? highCost
                    ? 'bg-blue-900 border-blue-950 text-white'
                    : medCost
                      ? 'bg-blue-700 border-blue-800 text-white'
                      : 'bg-blue-600 border-blue-700 text-white'
                  : highCost
                    ? 'bg-cyan-900 border-cyan-950 text-white'
                    : medCost
                      ? 'bg-cyan-800 border-cyan-900 text-white'
                      : 'bg-cyan-700 border-cyan-800 text-white';
                return (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setHoveredTileIdx(idx)}
                    onMouseLeave={() => setHoveredTileIdx(null)}
                    onFocus={() => setHoveredTileIdx(idx)}
                    aria-label={`Tile row ${tile.row + 1} col ${tile.col + 1}, weight ${tile.complexityWeight.toFixed(2)}, assigned GPU ${tile.assignedGpu}`}
                    className={`rounded border p-2 text-left transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-blue-700 ${bgClass}`}
                  >
                    <div className="font-mono tabular-nums text-[10px] font-semibold">
                      G{tile.assignedGpu}
                    </div>
                    <div className="font-mono tabular-nums text-[10px]">
                      {tile.complexityWeight.toFixed(2)}×
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
              <span>
                {hoveredTileIdx !== null
                  ? `Tile [${result.tiles[hoveredTileIdx].row},${result.tiles[hoveredTileIdx].col}] · Complexity ${result.tiles[hoveredTileIdx].complexityWeight.toFixed(2)}× · Assigned GPU ${result.tiles[hoveredTileIdx].assignedGpu} · Est ${result.tiles[hoveredTileIdx].estimatedMs.toFixed(3)} ms`
                  : 'Hover or focus any tile to inspect its complexity weight and predicted render time.'}
              </span>
              <span>Load Imbalance: {result.loadImbalanceMs.toFixed(2)} ms</span>
            </div>
          </section>

          {/* Frame-Time Scaling & Break-Even Curve SVG */}
          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-950 font-sans">
                  Break-Even Scaling Curve (Frame Time vs Reference Workload)
                </h2>
                <p className="text-xs text-slate-500">
                  Lower is faster. VORTEX MESH tracks Single-GPU below the break-even threshold and scales below it under heavier loads.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                <span>— VORTEX MESH (Cobalt)</span>
                <span>-- Single GPU (Slate)</span>
                <span>— Static 50/50 (Amber)</span>
              </div>
            </div>

            <div className="mt-4 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full max-w-[680px] h-auto"
                role="img"
                aria-label="Frame time scaling curve comparing Single GPU, Static 50/50, and VORTEX MESH"
              >
                {/* Horizontal gridlines */}
                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = maxChartY * frac;
                  const y = toY(val);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeWidth={1}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-500 text-[10px] font-mono"
                      >
                        {val.toFixed(0)}ms
                      </text>
                    </g>
                  );
                })}

                {/* Axes */}
                <line
                  x1={padL}
                  y1={chartH - padB}
                  x2={chartW - padR}
                  y2={chartH - padB}
                  stroke="#94A3B8"
                  strokeWidth={1}
                />
                <line
                  x1={padL}
                  y1={padT}
                  x2={padL}
                  y2={chartH - padB}
                  stroke="#94A3B8"
                  strokeWidth={1}
                />

                {/* X-axis ticks */}
                {[2, 10, 18, 26, 36].map((w) => (
                  <text
                    key={w}
                    x={toX(w)}
                    y={chartH - 12}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-mono"
                  >
                    {w}ms
                  </text>
                ))}

                {/* Current operating workload vertical guide */}
                <line
                  x1={toX(input.baseFrameWorkMs)}
                  y1={padT}
                  x2={toX(input.baseFrameWorkMs)}
                  y2={chartH - padB}
                  stroke="#CBD5E1"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                />

                {/* Static 50/50 */}
                <polyline
                  fill="none"
                  stroke="#D97706"
                  strokeWidth={2}
                  points={buildPolyline('equal')}
                />

                {/* Single GPU */}
                <polyline
                  fill="none"
                  stroke="#475569"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  points={buildPolyline('single')}
                />

                {/* VORTEX MESH */}
                <polyline
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth={2.5}
                  points={buildPolyline('vortex')}
                />

                {/* Current Point Marker */}
                <circle
                  cx={toX(input.baseFrameWorkMs)}
                  cy={toY(result.predictedFrameTimeMs)}
                  r={4.5}
                  fill="#1D4ED8"
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                />
              </svg>
            </div>

            {/* Frame Budget Breakdown Bar */}
            <div className="mt-5 border-t border-slate-200 pt-4">
              <div className="flex justify-between text-xs text-slate-600 mb-2">
                <span className="font-medium text-slate-800">Frame Execution Decomposition</span>
                <span className="font-mono tabular-nums">
                  GPU 0 Util: {result.primaryUtilizationPercent.toFixed(0)}% · GPU 1 Util:{' '}
                  {result.secondaryUtilizationPercent.toFixed(0)}%
                </span>
              </div>
              <div className="flex h-4 w-full overflow-hidden rounded bg-slate-100">
                <div
                  className="bg-slate-600"
                  style={{
                    width: `${((input.baseFrameWorkMs * input.serialFraction) / timelineTotal) * 100}%`,
                  }}
                  title="Serial CPU / Present Fraction"
                />
                <div
                  className="bg-blue-700"
                  style={{
                    width: `${(Math.max(result.primaryComputeMs, result.secondaryComputeMs) / timelineTotal) * 100}%`,
                  }}
                  title="Parallel GPU Execution Window"
                />
                <div
                  className="bg-amber-600"
                  style={{
                    width: `${(result.effectiveExposedCommMs / timelineTotal) * 100}%`,
                  }}
                  title="Exposed PCIe & Sync Latency"
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-[11px] font-mono tabular-nums text-slate-600">
                <span>
                  Serial: {(input.baseFrameWorkMs * input.serialFraction).toFixed(2)} ms
                </span>
                <span>GPU 0 Compute: {result.primaryComputeMs.toFixed(2)} ms</span>
                <span>GPU 1 Compute: {result.secondaryComputeMs.toFixed(2)} ms</span>
                <span>Exposed PCIe/Sync: {result.effectiveExposedCommMs.toFixed(2)} ms</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
