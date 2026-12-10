export type GpuVendor = 'NVIDIA' | 'AMD' | 'Intel';

export interface GpuDeviceProfile {
  id: string;
  name: string;
  vendor: GpuVendor;
  architecture: string;
  releaseYear: number;
  fp32Tflops: number;
  memBandwidthGBs: number;
  vramGB: number;
  tdpWatts: number;
  vulkanVersion: string;
  dx12Tier: string;
  notes: string;
}

export interface InterconnectProfile {
  id: string;
  label: string;
  effectiveBandwidthGBs: number;
  baseSyncLatencyMs: number;
  numaQpiPenaltyMs: number;
  description: string;
}

export type SchedulingStrategy =
  | 'single-gpu'
  | 'static-equal'
  | 'proportional-static'
  | 'vortex-mesh-adaptive';

export type WorkloadMode =
  | 'hybrid-sfr-tiles'
  | 'async-shadow-gi-offload'
  | 'postprocess-temporal-split';

export interface SimulationInput {
  primaryGpuId: string;
  secondaryGpuId: string;
  interconnectId: string;
  strategy: SchedulingStrategy;
  workloadMode: WorkloadMode;
  resolutionWidth: number;
  resolutionHeight: number;
  baseFrameWorkMs: number; // Workload cost on 11.34 TFLOPS reference (GTX 1080 Ti)
  serialFraction: number; // 0.05 to 0.45
  sceneSkew: number; // 0.0 (uniform) to 1.0 (heavy center/upper-quadrant concentration)
  dmaOverlapFactor: number; // 0.0 (blocking) to 0.75 (async copy engine overlap)
  compressionRatio: number; // 1.0 (uncompressed RGBA16F) to 2.5 (delta/BC/FP16-packed)
}

export interface TileAssignment {
  row: number;
  col: number;
  complexityWeight: number;
  assignedGpu: 0 | 1;
  estimatedMs: number;
}

export interface SimulationOutput {
  primaryGpu: GpuDeviceProfile;
  secondaryGpu: GpuDeviceProfile;
  interconnect: InterconnectProfile;
  singleGpuTimeMs: number;
  predictedFrameTimeMs: number;
  predictedFps: number;
  speedupVsSingle: number;
  amdahlUpperBound: number;
  primaryComputeMs: number;
  secondaryComputeMs: number;
  transferVolumeMB: number;
  communicationTimeMs: number;
  effectiveExposedCommMs: number;
  schedulingOverheadMs: number;
  loadImbalanceMs: number;
  primarySharePercent: number;
  secondarySharePercent: number;
  primaryUtilizationPercent: number;
  secondaryUtilizationPercent: number;
  breakEvenComputeMs: number;
  offloadBeneficial: boolean;
  gatedToSingleGpu: boolean;
  vramBottleNeckWarning: string | null;
  tiles: TileAssignment[];
}

export const GPU_PROFILES: GpuDeviceProfile[] = [
  {
    id: 'gtx-1080-ti',
    name: 'NVIDIA GeForce GTX 1080 Ti',
    vendor: 'NVIDIA',
    architecture: 'Pascal (GP102)',
    releaseYear: 2017,
    fp32Tflops: 11.34,
    memBandwidthGBs: 484,
    vramGB: 11,
    tdpWatts: 250,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_1 (Tier 2 Resource Binding)',
    notes: 'Primary experimental GPU on HP ProLiant ML350p Gen8. No hardware RT or Tensor Cores.',
  },
  {
    id: 'rx-580-8g',
    name: 'AMD Radeon RX 580',
    vendor: 'AMD',
    architecture: 'Polaris 20 (GCN 4)',
    releaseYear: 2017,
    fp32Tflops: 6.17,
    memBandwidthGBs: 256,
    vramGB: 8,
    tdpWatts: 185,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_0 (Tier 3 Resource Binding)',
    notes: 'Cross-vendor async-compute strong secondary node; requires host-visible staging for NVIDIA interop.',
  },
  {
    id: 'rtx-3060-12g',
    name: 'NVIDIA GeForce RTX 3060',
    vendor: 'NVIDIA',
    architecture: 'Ampere (GA106)',
    releaseYear: 2021,
    fp32Tflops: 12.74,
    memBandwidthGBs: 360,
    vramGB: 12,
    tdpWatts: 170,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_2 (DXR 1.1 + Mesh Shaders)',
    notes: 'Modern architecture pairing test: supports hardware ray tracing and FP16/INT8 Tensor ops alongside Pascal.',
  },
  {
    id: 'rx-6700-xt',
    name: 'AMD Radeon RX 6700 XT',
    vendor: 'AMD',
    architecture: 'RDNA 2 (Navi 22)',
    releaseYear: 2021,
    fp32Tflops: 13.21,
    memBandwidthGBs: 384,
    vramGB: 12,
    tdpWatts: 230,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_2 (DXR 1.1)',
    notes: 'High-throughput cross-vendor pairing with 96 MB Infinity Cache reducing effective VRAM pressure.',
  },
  {
    id: 'gtx-970-4g',
    name: 'NVIDIA GeForce GTX 970',
    vendor: 'NVIDIA',
    architecture: 'Maxwell 2 (GM204)',
    releaseYear: 2014,
    fp32Tflops: 3.49,
    memBandwidthGBs: 224,
    vramGB: 3.5,
    tdpWatts: 145,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_1 (Segmented 3.5+0.5 GB VRAM)',
    notes: 'Legacy low-VRAM test case demonstrating severe asymmetry and capacity-aware asset partitioning.',
  },
  {
    id: 'intel-arc-a750',
    name: 'Intel Arc A750',
    vendor: 'Intel',
    architecture: 'Alchemist (Xe-HPG)',
    releaseYear: 2022,
    fp32Tflops: 17.2,
    memBandwidthGBs: 512,
    vramGB: 8,
    tdpWatts: 225,
    vulkanVersion: '1.3',
    dx12Tier: 'FL 12_2 (XMX + Ray Tracing)',
    notes: 'Highlights Resizable BAR dependency on legacy PCIe 3.0 Ivy Bridge-EP platforms (ML350p Gen8 lacks ReBAR).',
  },
];

export const INTERCONNECT_PROFILES: InterconnectProfile[] = [
  {
    id: 'pcie3-x16-same-socket',
    label: 'PCIe 3.0 x16 (Same CPU Socket)',
    effectiveBandwidthGBs: 12.3,
    baseSyncLatencyMs: 0.14,
    numaQpiPenaltyMs: 0.0,
    description: 'Both GPUs wired to Socket 0 (Slots 1 & 3 on ML350p Gen8). Optimal Gen3 DMA path without QPI hop.',
  },
  {
    id: 'pcie3-x16-cross-qpi',
    label: 'PCIe 3.0 x16 (Cross-Socket QPI Hop)',
    effectiveBandwidthGBs: 10.6,
    baseSyncLatencyMs: 0.18,
    numaQpiPenaltyMs: 0.32,
    description: 'GPU 0 on Xeon Socket 0 (Slot 1) and GPU 1 on Xeon Socket 1 (Slot 6), traversing 8.0 GT/s Intel QPI link.',
  },
  {
    id: 'pcie3-x8-secondary',
    label: 'PCIe 3.0 x8 (Bifurcated / x8 Slot)',
    effectiveBandwidthGBs: 6.15,
    baseSyncLatencyMs: 0.16,
    numaQpiPenaltyMs: 0.08,
    description: 'Secondary GPU constrained to x8 electrical lanes. Severely lowers communication break-even threshold.',
  },
  {
    id: 'pcie4-x16-modern',
    label: 'PCIe 4.0 x16 (Modern Workstation Ref)',
    effectiveBandwidthGBs: 24.8,
    baseSyncLatencyMs: 0.09,
    numaQpiPenaltyMs: 0.0,
    description: 'Reference modern PCIe 4.0 host bus for comparative architectural scaling projection.',
  },
];

const REFERENCE_TFLOPS = 11.34; // GTX 1080 Ti baseline

export function getGpuProfile(id: string): GpuDeviceProfile {
  return GPU_PROFILES.find((g) => g.id === id) ?? GPU_PROFILES[0];
}

export function getInterconnectProfile(id: string): InterconnectProfile {
  return INTERCONNECT_PROFILES.find((i) => i.id === id) ?? INTERCONNECT_PROFILES[0];
}

/**
 * Generates an 8x6 (48-tile) deterministic spatial complexity grid.
 * Higher sceneSkew concentrates fragment shading & overdraw near center/horizon.
 */
export function buildComplexityGrid(sceneSkew: number): number[] {
  const rows = 6;
  const cols = 8;
  const weights: number[] = [];
  let sum = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c + 0.5) / cols - 0.5;
      const ny = (r + 0.5) / rows - 0.45;
      const dist = Math.sqrt(nx * nx + ny * ny);
      const radialBoost = Math.exp(-dist * dist * 6.5);
      const w = 1.0 + sceneSkew * 2.8 * radialBoost;
      weights.push(w);
      sum += w;
    }
  }

  // Normalize so average tile weight is 1.0 (total weight = 48.0)
  const scale = (rows * cols) / sum;
  return weights.map((w) => w * scale);
}

/**
 * Estimates per-frame transfer payload in Megabytes depending on workload mode.
 */
export function estimateTransferVolumeMB(
  width: number,
  height: number,
  secondaryFraction: number,
  workloadMode: WorkloadMode,
  compressionRatio: number
): number {
  const pixels = width * height;
  if (secondaryFraction <= 0) return 0;

  // Hybrid SFR tiles: secondary GPU renders fraction of screen, sends RGBA16F color (8 bytes/px) back to primary
  if (workloadMode === 'hybrid-sfr-tiles') {
    const rawBytes = pixels * secondaryFraction * 8;
    return rawBytes / (1024 * 1024) / Math.max(1, compressionRatio);
  }

  // Async Shadow + Half-Res GI Offload: depth pyramid down + compact shadow/irradiance atlas up (~3.5 B/px equivalent)
  if (workloadMode === 'async-shadow-gi-offload') {
    const rawBytes = pixels * 3.2 * (0.4 + 0.6 * secondaryFraction);
    return rawBytes / (1024 * 1024) / Math.max(1, compressionRatio);
  }

  // Post-process / Temporal Reconstruction Split: primary sends color+motion+depth (~12 B/px) once per frame
  const rawBytes = pixels * 10.0 * Math.min(1, secondaryFraction * 1.35);
  return rawBytes / (1024 * 1024) / Math.max(1, compressionRatio);
}

export function simulateVortexMesh(input: SimulationInput): SimulationOutput {
  const primaryGpu = getGpuProfile(input.primaryGpuId);
  const secondaryGpu = getGpuProfile(input.secondaryGpuId);
  const interconnect = getInterconnectProfile(input.interconnectId);

  const serialFraction = Math.min(0.45, Math.max(0.05, input.serialFraction));
  const parallelFraction = 1 - serialFraction;

  // Effective compute capability blends FP32 compute (70%) and memory bandwidth normalized to 484 GB/s (30%)
  const scoreGpu = (g: GpuDeviceProfile) =>
    0.7 * (g.fp32Tflops / REFERENCE_TFLOPS) + 0.3 * (g.memBandwidthGBs / 484);

  const p0 = scoreGpu(primaryGpu);
  const p1 = scoreGpu(secondaryGpu);

  // Single GPU frame time (Primary GPU renders 100%)
  const singleSerialMs = input.baseFrameWorkMs * serialFraction;
  const singleParallelMs = (input.baseFrameWorkMs * parallelFraction) / p0;
  const singleGpuTimeMs = singleSerialMs + singleParallelMs;

  const amdahlUpperBound = 1 / (serialFraction + parallelFraction / (1 + p1 / p0));

  const weights = buildComplexityGrid(input.sceneSkew);
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let vramBottleNeckWarning: string | null = null;
  if (secondaryGpu.vramGB < 4.5) {
    vramBottleNeckWarning = `${secondaryGpu.name} exposes only ${secondaryGpu.vramGB} GB effective VRAM; VORTEX MESH restricts it to low-res irradiance/compute tasks to avoid host-memory thrashing.`;
  } else if (primaryGpu.vendor !== secondaryGpu.vendor) {
    vramBottleNeckWarning = `Cross-vendor path (${primaryGpu.vendor} + ${secondaryGpu.vendor}): requires staging through host-coherent pinned DDR3 memory rather than direct PCIe P2P BAR mapping.`;
  }

  // Handle Single GPU baseline immediately
  if (input.strategy === 'single-gpu') {
    const tiles: TileAssignment[] = weights.map((w, idx) => ({
      row: Math.floor(idx / 8),
      col: idx % 8,
      complexityWeight: w,
      assignedGpu: 0,
      estimatedMs: (singleParallelMs * w) / totalWeight,
    }));

    return {
      primaryGpu,
      secondaryGpu,
      interconnect,
      singleGpuTimeMs,
      predictedFrameTimeMs: singleGpuTimeMs,
      predictedFps: 1000 / singleGpuTimeMs,
      speedupVsSingle: 1.0,
      amdahlUpperBound,
      primaryComputeMs: singleParallelMs,
      secondaryComputeMs: 0,
      transferVolumeMB: 0,
      communicationTimeMs: 0,
      effectiveExposedCommMs: 0,
      schedulingOverheadMs: 0,
      loadImbalanceMs: 0,
      primarySharePercent: 100,
      secondarySharePercent: 0,
      primaryUtilizationPercent: 100,
      secondaryUtilizationPercent: 0,
      breakEvenComputeMs: 0,
      offloadBeneficial: false,
      gatedToSingleGpu: false,
      vramBottleNeckWarning: null,
      tiles,
    };
  }

  // Determine tile assignments and workload shares for multi-GPU strategies
  const tileAssigned: (0 | 1)[] = new Array(weights.length).fill(0);

  if (input.strategy === 'static-equal') {
    // Naive 50/50 split by screen area (top 24 tiles -> GPU0, bottom 24 tiles -> GPU1)
    for (let i = 0; i < weights.length; i++) {
      tileAssigned[i] = i < 24 ? 0 : 1;
    }
  } else if (input.strategy === 'proportional-static') {
    // Split contiguous screen rows proportional to TFLOPS without complexity map awareness
    const targetShare1 = p1 / (p0 + p1);
    const numTiles1 = Math.round(weights.length * targetShare1);
    for (let i = 0; i < weights.length; i++) {
      tileAssigned[i] = i >= weights.length - numTiles1 ? 1 : 0;
    }
  } else {
    // VORTEX MESH Dynamic Complexity-Weighted Greedy Bin-Packing (LPT-style on weighted tiles)
    // Target compute balance minimizes max(W0/p0, W1/p1)
    const indexed = weights.map((w, idx) => ({ w, idx })).sort((a, b) => b.w - a.w);
    let load0 = 0;
    let load1 = 0;
    // Account for communication cost per unit of offloaded work
    for (const item of indexed) {
      const finish0 = (load0 + item.w) / p0;
      const finish1 = (load1 + item.w) / p1;
      if (finish0 <= finish1) {
        tileAssigned[item.idx] = 0;
        load0 += item.w;
      } else {
        tileAssigned[item.idx] = 1;
        load1 += item.w;
      }
    }
  }

  let w0 = 0;
  let w1 = 0;
  for (let i = 0; i < weights.length; i++) {
    if (tileAssigned[i] === 0) w0 += weights[i];
    else w1 += weights[i];
  }

  const share0 = w0 / totalWeight;
  const share1 = w1 / totalWeight;

  const primaryComputeMs = (input.baseFrameWorkMs * parallelFraction * share0) / p0;
  const secondaryComputeMs = (input.baseFrameWorkMs * parallelFraction * share1) / p1;

  const transferVolumeMB = estimateTransferVolumeMB(
    input.resolutionWidth,
    input.resolutionHeight,
    share1,
    input.workloadMode,
    input.compressionRatio
  );

  // Convert MB to GB (transferVolumeMB / 1024) / GBs * 1000 ms
  const rawTransferMs = (transferVolumeMB / 1024 / interconnect.effectiveBandwidthGBs) * 1000;
  const syncPenaltyMs =
    interconnect.baseSyncLatencyMs +
    interconnect.numaQpiPenaltyMs +
    (primaryGpu.vendor !== secondaryGpu.vendor ? 0.12 : 0.0);

  const communicationTimeMs = share1 > 0 ? rawTransferMs + syncPenaltyMs : 0;

  // Overlap only applies effectively in VORTEX MESH adaptive pipeline (and partially in proportional)
  const effectiveOverlap =
    input.strategy === 'vortex-mesh-adaptive'
      ? input.dmaOverlapFactor
      : input.strategy === 'proportional-static'
        ? input.dmaOverlapFactor * 0.25
        : 0;

  const effectiveExposedCommMs =
    share1 > 0 ? syncPenaltyMs + rawTransferMs * (1 - effectiveOverlap) : 0;

  const schedulingOverheadMs =
    input.strategy === 'vortex-mesh-adaptive'
      ? 0.08
      : input.strategy === 'proportional-static'
        ? 0.04
        : 0.02;

  const parallelStageMs = Math.max(primaryComputeMs, secondaryComputeMs);
  const loadImbalanceMs = Math.abs(primaryComputeMs - secondaryComputeMs);

  let predictedFrameTimeMs =
    singleSerialMs + parallelStageMs + effectiveExposedCommMs + schedulingOverheadMs;

  // Break-even calculation: minimum baseFrameWorkMs where parallel gain > exposed communication + scheduling
  // Parallel gain per ms of baseFrameWorkMs = parallelFraction * (1/p0 - max(share0/p0, share1/p1))
  const perMsGain =
    parallelFraction * (1 / p0 - Math.max(share0 / p0, share1 / p1));
  const fixedOverheadMs = effectiveExposedCommMs + schedulingOverheadMs;
  const breakEvenComputeMs = perMsGain > 0.001 ? fixedOverheadMs / perMsGain : Infinity;

  let gatedToSingleGpu = false;
  let finalShare0 = share0;
  let finalShare1 = share1;
  let finalPrimaryComputeMs = primaryComputeMs;
  let finalSecondaryComputeMs = secondaryComputeMs;
  let finalTransferMB = transferVolumeMB;
  let finalExposedCommMs = effectiveExposedCommMs;

  // VORTEX MESH Break-Even Gating: if cooperative offload would hurt frame time, gracefully revert to Primary GPU
  if (input.strategy === 'vortex-mesh-adaptive' && predictedFrameTimeMs > singleGpuTimeMs) {
    gatedToSingleGpu = true;
    predictedFrameTimeMs = singleGpuTimeMs + 0.03; // tiny telemetry check overhead
    finalShare0 = 1;
    finalShare1 = 0;
    finalPrimaryComputeMs = singleParallelMs;
    finalSecondaryComputeMs = 0;
    finalTransferMB = 0;
    finalExposedCommMs = 0;
  }

  const tiles: TileAssignment[] = weights.map((w, idx) => {
    const gpu: 0 | 1 = gatedToSingleGpu ? 0 : tileAssigned[idx];
    const perf = gpu === 0 ? p0 : p1;
    return {
      row: Math.floor(idx / 8),
      col: idx % 8,
      complexityWeight: w,
      assignedGpu: gpu,
      estimatedMs: (input.baseFrameWorkMs * parallelFraction * (w / totalWeight)) / perf,
    };
  });

  const maxCompute = Math.max(finalPrimaryComputeMs, finalSecondaryComputeMs, 0.001);
  const primaryUtilizationPercent = Math.min(100, (finalPrimaryComputeMs / maxCompute) * 100);
  const secondaryUtilizationPercent =
    finalSecondaryComputeMs > 0 ? Math.min(100, (finalSecondaryComputeMs / maxCompute) * 100) : 0;

  return {
    primaryGpu,
    secondaryGpu,
    interconnect,
    singleGpuTimeMs,
    predictedFrameTimeMs,
    predictedFps: 1000 / predictedFrameTimeMs,
    speedupVsSingle: singleGpuTimeMs / predictedFrameTimeMs,
    amdahlUpperBound,
    primaryComputeMs: finalPrimaryComputeMs,
    secondaryComputeMs: finalSecondaryComputeMs,
    transferVolumeMB: finalTransferMB,
    communicationTimeMs: gatedToSingleGpu ? 0 : communicationTimeMs,
    effectiveExposedCommMs: finalExposedCommMs,
    schedulingOverheadMs: gatedToSingleGpu ? 0.03 : schedulingOverheadMs,
    loadImbalanceMs: gatedToSingleGpu ? 0 : loadImbalanceMs,
    primarySharePercent: finalShare0 * 100,
    secondarySharePercent: finalShare1 * 100,
    primaryUtilizationPercent,
    secondaryUtilizationPercent,
    breakEvenComputeMs,
    offloadBeneficial: !gatedToSingleGpu && predictedFrameTimeMs < singleGpuTimeMs,
    gatedToSingleGpu,
    vramBottleNeckWarning,
    tiles,
  };
}
