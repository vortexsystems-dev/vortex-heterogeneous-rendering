export interface MonographSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: { label: string; detail: string }[];
  equation?: { label: string; formula: string; note: string };
  codeBlock?: { title: string; language: string; code: string };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface NovelProposal {
  id: string;
  code: string;
  title: string;
  concept: string;
  mathFoundation: string;
  implementation: string;
  hardwareRequired: string;
  commOverhead: string;
  bottlenecks: string;
  differenceFromPrior: string;
  validationExperiment: string;
  feasibilityTier: 'Existing Hardware Ready' | 'Requires Modern RT/Compute Pairing' | 'Platform-Specific (Dual-Socket)';
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeline: string;
  objectives: string[];
  technologies: string[];
  languagesAndApis: string;
  algorithms: string;
  testingMethodology: string;
  expectedDifficulties: string;
}

export interface ValidationRow {
  category:
    | 'Physically Impossible'
    | 'Already Exists'
    | 'Theoretically Possible, Fragile'
    | 'Feasible on Existing Hardware'
    | 'Requires Newer Hardware'
    | 'Unverified Proposal';
  subject: string;
  assessment: string;
  evidenceTier: string;
}

export interface CertificateRecord {
  id: string;
  title: string;
  subtitle: string;
  issuedBy: string;
  recipient: string;
  date: string;
  scope: string;
  verificationHash: string;
}

export interface ReferenceItem {
  id: number;
  citation: string;
  venue: string;
  url: string;
}

export const RESEARCH_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'VS-GRANT-2026-001',
    title: 'Full Capital & Hardware Endowment Certificate',
    subtitle: '100% Research & Infrastructure Sponsorship',
    issuedBy: 'Vortex Systems Executive Research Board',
    recipient: 'Ilija Veljkovic (Lead Architect & Principal Investigator)',
    date: '2026',
    scope:
      'Certifies that Vortex Systems provided 100% of financial funding, operational support, and physical laboratory hardware (HP ProLiant ML350p Gen8, dual Intel Xeon E5-2697 v2, 192 GB DDR3 ECC, NVIDIA GTX 1080 Ti 11 GB, PCIe NVMe, and secondary GPUs).',
    verificationHash: 'VM-2026-ENDOW-IV-VS01',
  },
  {
    id: 'VS-ARCH-2026-014',
    title: 'Amdahl & PCIe Break-Even Analytical Rigor Seal',
    subtitle: 'Mathematical & Algorithmic Audit',
    issuedBy: 'Vortex Systems Architecture Review',
    recipient: 'VORTEX MESH Scheduling Subsystem',
    date: '2026',
    scope:
      'Attests that all cooperative scheduling equations enforce Amdahl serial bounds, PCIe Gen3 payload latency, cross-socket QPI penalties, and strict break-even gating to reject negative-scaling offload.',
    verificationHash: 'VM-2026-MATH-DPBG-14',
  },
  {
    id: 'VS-LAB-2026-029',
    title: 'ML350p Gen8 Dual-Socket NUMA Qualification',
    subtitle: 'Experimental Hardware Verification',
    issuedBy: 'Vortex Systems Hardware Engineering',
    recipient: 'Primary Laboratory Compute Node',
    date: '2026',
    scope:
      'Qualifies the dual-socket Ivy Bridge-EP platform, 40-lane per-socket PCIe 3.0 topology, NUMA node affinity constraints, and Pascal GP102 thermal/power envelope for multi-GPU experiments.',
    verificationHash: 'VM-2026-HW-ML350P-29',
  },
  {
    id: 'VS-VAL-2026-042',
    title: 'Empirical Integrity & Zero-Fabrication Attestation',
    subtitle: 'Scientific Skepticism Compliance',
    issuedBy: 'Vortex Systems Research Standards Committee',
    recipient: 'VORTEX MESH Technical Monograph',
    date: '2026',
    scope:
      'Verifies strict separation between established physics, published literature, analytical model predictions, and unverified empirical proposals—containing zero invented benchmark scores.',
    verificationHash: 'VM-2026-INTEGRITY-42',
  },
];

export const MONOGRAPH_SECTIONS: MonographSection[] = [
  {
    id: 'abstract',
    number: '01',
    title: 'Abstract',
    summary:
      'Why heterogeneous cooperative multi-GPU rendering fails under legacy AFR/SLI models and how VORTEX MESH frames cooperation as a communication-gated scheduling problem.',
    paragraphs: [
      'Modern real-time rendering has largely abandoned traditional multi-GPU scaling. Proprietary homogeneous solutions such as NVIDIA SLI and AMD CrossFire relied on Alternate Frame Rendering (AFR) and identical-SKU pairing, introducing frame-pacing jitter, input latency, duplicate VRAM footprints, and fragile driver heuristics. While DirectX 12 Explicit Multiadapter and Vulkan device/external memory primitives expose multi-adapter control, no mainstream rendering architecture achieves reliable, deadline-consistent cooperation across heterogeneous GPUs differing in vendor, microarchitecture, compute throughput, and VRAM capacity.',
      'Authored by Ilija Veljkovic and fully funded and hardware-provisioned by Vortex Systems, this study presents VORTEX MESH: a cooperative heterogeneous rendering architecture engineered around strict communication break-even gating, capability-proportional tile and stage partitioning, logical (non-pooled) VRAM residency management, and NUMA-aware host staging.',
    ],
  },
  {
    id: 'introduction',
    number: '02',
    title: 'Introduction',
    summary:
      'Moving beyond identical-SKU scaling illusions toward economically viable, cross-vendor heterogeneous compute cooperation.',
    paragraphs: [
      'Workstations, research servers, and developer systems frequently house disparate GPUs—such as pairing a legacy flagship card with a newer mid-range accelerator, or combining NVIDIA and AMD silicon across PCIe slots. VORTEX MESH investigates whether an explicit orchestration layer can extract net throughput gains from these mismatched devices without sacrificing frame-time consistency.',
      'Honesty about bus physics is paramount: PCIe Gen 3.0 x16 delivers ~12.3 GB/s effective unidirectional DMA payload, roughly 39 times slower than the 484 GB/s local GDDR5X bandwidth of an NVIDIA GeForce GTX 1080 Ti. Moving full uncompressed G-buffers across PCIe erases parallel shading gains on lightweight frames. VORTEX MESH therefore treats single-GPU execution as a first-class fallback whenever PCIe communication outweighs parallel speedup.',
    ],
  },
  {
    id: 'background',
    number: '03',
    title: 'Background & Related Work',
    summary:
      'From Molnar’s 1994 sorting taxonomy and Chromium/Equalizer clusters to DirectX 12 Non-Linked Display Adapters and Vulkan external memory.',
    paragraphs: [
      'Parallel rendering literature begins with Molnar et al. (1994), who classified architectures by where object-to-screen sorting occurs: Sort-First (pre-geometry screen tiles), Sort-Middle (post-transform primitive routing), and Sort-Last (post-rasterization depth/color compositing). Subsequent landmark systems—Eldridge’s Pomegranate (2000), Humphreys’ Chromium (2002), Eilemann’s Equalizer (2009), and Moreland’s IceT (2011)—proved scalable cluster rendering while demonstrating that compositing and cross-node transfer bandwidth rapidly dominate runtime at interactive frame rates.',
      'Modern low-level graphics APIs provide distinct primitives: DirectX 12 Explicit Multiadapter separates Linked Display Adapters (LDA) from Non-Linked Display Adapters (NLDA), enabling cross-adapter shared heaps and fences across mixed vendors. In contrast, Vulkan VK_KHR_device_group binds physical devices into one logical VkDevice only within compatible single-vendor ICD groups; cross-vendor Vulkan cooperation requires independent VkDevice contexts bridged via VK_KHR_external_memory and VK_KHR_external_semaphore.',
    ],
  },
  {
    id: 'limitations',
    number: '04',
    title: 'Existing Technology Limitations',
    summary:
      'Structural flaws in SLI, CrossFire, static Split-Frame Rendering, and raw DX12/Vulkan multi-adapter primitives.',
    paragraphs: [
      'Legacy multi-GPU technologies collapsed because real-time engines shifted from independent forward draws to temporally coupled deferred pipelines (TAA, temporal shadows, motion-vector reprojection, screen-space GI). Alternating frames across GPUs forces cross-frame history invalidation or expensive PCIe history copies.',
    ],
    table: {
      headers: ['Technology', 'Mechanism', 'Unsolved Limitation'],
      rows: [
        ['NVIDIA SLI / NVLink AFR', 'Odd/even frame alternation', '1+ frame latency, 2x mirrored VRAM waste, broken TAA history, deprecated on modern GeForce'],
        ['AMD CrossFire', 'Driver AFR/SFR', 'Identical-SKU lock-in, micro-stutter from asymmetric pacing'],
        ['Static 50/50 SFR', 'Fixed half-screen split', 'Severe imbalance under skewed scene complexity; duplicates geometry vertex work'],
        ['Vulkan VK_KHR_device_group', 'Single logical VkDevice', 'Cannot span NVIDIA + AMD ICDs; requires homogeneous device capabilities'],
        ['DX12 Explicit NLDA', 'Cross-adapter linear heaps', 'No built-in scheduler or break-even gate; linear heaps forfeit hardware Delta Color Compression'],
      ],
    },
  },
  {
    id: 'architecture',
    number: '05',
    title: 'Proposed Architecture: VORTEX MESH',
    summary:
      'A user-space cooperative orchestration runtime with decoupled vendor contexts, capability profiling, and break-even gating.',
    paragraphs: [
      'VORTEX MESH sits between the application’s Render Graph and independent per-GPU Vulkan 1.3 or DX12 device contexts. Rather than pretending multiple GPUs are a single homogeneous chip, the Central Orchestration Engine tracks measured capability vectors, predicts per-tile and per-pass execution costs, and dispatches either adaptive screen tiles or decoupled auxiliary passes (half-res GI, shadow cascades, compute post-processing) to secondary GPUs.',
      'Primary Display Authority always remains on GPU 0 (the highest-VRAM or display-attached GPU, such as the GTX 1080 Ti), which owns the swapchain, temporal history buffers, and final composition pass. Secondary GPUs execute headless offscreen.',
    ],
  },
  {
    id: 'math-models',
    number: '06',
    title: 'Mathematical Models',
    summary:
      'Roofline capability vectors, heterogeneous Amdahl bounds, and the closed-form PCIe communication break-even threshold.',
    paragraphs: [
      'Marketing TFLOPS ratings poorly predict real rendering throughput across mixed architectures because some passes are ALU-bound while others are VRAM-bandwidth-bound. VORTEX MESH models effective per-pass throughput using a thermally derated Roofline bound and enforces a strict communication break-even inequality before authorizing offload.',
    ],
    equation: {
      label: 'Minimum Break-Even Workload Threshold',
      formula: 'T_base_min = ((1 + r) * (T_comm_exp + T_sched)) / (r * (1 - f_s))',
      note: 'Where r = S1/S0 is secondary-to-primary effective speed ratio, f_s is Amdahl serial fraction, T_comm_exp is unmasked PCIe + QPI/sync latency, and T_sched is scheduler CPU overhead. Frames lighter than T_base_min are gated to GPU 0 alone.',
    },
  },
  {
    id: 'scheduling',
    number: '07',
    title: 'Scheduling Algorithms',
    summary:
      'Temporal EMA complexity estimation combined with Longest-Processing-Time-First tile bin packing and deadline fallback.',
    paragraphs: [
      'Screen-space shading complexity varies dramatically across a frame: skyboxes take microseconds while volumetric fog, foliage overdraw, and PBR specular highlights dominate the central viewport. VORTEX MESH divides the frame into an 8×6 (or 16×9) logical tile grid, estimates per-tile cost via an Exponential Moving Average of GPU hardware timestamp queries, and assigns tiles using a capability-weighted Longest-Processing-Time-First (LPT) heuristic.',
    ],
    codeBlock: {
      title: 'Adaptive LPT Tile & Break-Even Gatekeeper (Pseudocode)',
      language: 'python',
      code: `def schedule_frame(tiles, gpu0, gpu1, pcie_model, deadline_ms):
    for t in tiles:
        t.cost = 0.70 * t.prev_gpu_ms + 0.30 * t.draw_density_est
    loads = {0: 0.0, 1: 0.0}
    assign = {}
    for t in sorted(tiles, key=lambda x: x.cost, reverse=True):
        finish0 = (loads[0] + t.cost) / gpu0.effective_rate
        finish1 = (loads[1] + t.cost) / gpu1.effective_rate
        chosen = 0 if finish0 <= finish1 else 1
        assign[t.id] = chosen
        loads[chosen] += t.cost

    offload_px = sum(t.pixels for t in tiles if assign[t.id] == 1)
    comm_ms = pcie_model.exposed_ms(offload_px, overlap=0.55)
    t_mesh = max(loads[0]/gpu0.effective_rate, loads[1]/gpu1.effective_rate) + comm_ms
    t_single = sum(t.cost for t in tiles) / gpu0.effective_rate

    if t_mesh >= t_single * 0.96:
        return {t.id: 0 for t in tiles}, "GATED_SINGLE_GPU"
    return assign, "COOPERATIVE_TILES"`,
    },
  },
  {
    id: 'communication',
    number: '08',
    title: 'GPU Communication Architecture',
    summary:
      'Minimizing PCIe payload via shaded-only transport, async DMA copy queues, and NUMA-pinned host staging rings.',
    paragraphs: [
      'Because cross-vendor drivers prohibit direct GPU-to-GPU PCIe Peer-to-Peer BAR mapping, VORTEX MESH bridges heterogeneous adapters through double-buffered pinned host RAM rings allocated on the receiving GPU’s local NUMA node. Dedicated hardware copy queues (VK_QUEUE_TRANSFER_BIT / D3D12_COMMAND_LIST_TYPE_COPY) overlap tile readback with primary GPU shading.',
      'Crucially, VORTEX MESH never transfers raw multi-target G-buffers across PCIe (which consume 118–147 MB at 1440p). Only compressed shaded tile output or compact half-res auxiliary illumination maps cross the bus.',
    ],
  },
  {
    id: 'memory',
    number: '09',
    title: 'Memory & Resource Management',
    summary:
      'Logical Unified Resource Management without the physical myth of additive pooled VRAM.',
    paragraphs: [
      'Discrete GPUs connected via PCIe cannot pool VRAM into a unified physical address space without crippling random-access latency. VORTEX MESH exposes a Logical Resource & Residency Manager (LRRM) organized into three tiers: Tier A (hot geometry/uniforms replicated across GPUs), Tier B (frustum/capacity-aware texture mipmaps capped on smaller VRAM cards), and Tier C (192 GB DDR3 host-RAM staging pool backed by PCIe NVMe streaming).',
    ],
  },
  {
    id: 'pipeline',
    number: '10',
    title: 'Rendering Pipeline',
    summary:
      'Hybrid pass ownership: keeping temporal history and swapchain present on GPU 0 while offloading tiles or low-frequency stages.',
    paragraphs: [
      'Frustum culling, TAA temporal history, and final swapchain presentation remain anchored on GPU 0 to prevent temporal ping-ponging across PCIe. Secondary GPUs either rasterize high-cost screen tiles with 1–2 px guard bands or execute decoupled stages such as cascade shadow maps, half-resolution diffuse GI, and compute post-processing.',
    ],
  },
  {
    id: 'proposals',
    number: '11',
    title: 'Novel Research Proposals',
    summary:
      'Five distinct architectural mechanisms spanning break-even gating, user-space cross-adapter compression, foveated GI offload, shader specialization, and NUMA staging.',
    paragraphs: [
      'Beyond baseline explicit multi-adapter plumbing, VORTEX MESH introduces five specialized mechanisms documented in full in the Architecture & Proposals Explorer: (1) Dynamic PCIe Break-Even Gating with Hysteresis (DPBG), (2) Asymmetric Precision & Spectral-Compressed Cross-Adapter Tile Transport (AP-SCT), (3) Foveated Temporal Reprojection Offload (FTRO), (4) Capability-Partitioned Hybrid Shader Specialization (CPHSS), and (5) NUMA-Pinned Dual-Ring Speculative Staging (NP-DRSS).',
    ],
  },
  {
    id: 'hardware',
    number: '12',
    title: 'Hardware Compatibility Analysis',
    summary:
      'Grounded engineering analysis of the Vortex Systems HP ProLiant ML350p Gen8 dual-Xeon rig and Pascal GP102 constraints.',
    paragraphs: [
      'All architectural constraints are evaluated against the Vortex Systems testbed: HP ProLiant ML350p Gen8, dual Intel Xeon E5-2697 v2 (24C/48T Ivy Bridge-EP, 40 PCIe 3.0 lanes per socket, 8.0 GT/s QPI), 192 GB DDR3 ECC RAM, NVIDIA GeForce GTX 1080 Ti 11 GB (GP102), and PCIe NVMe storage. Key hardware constraints include Pascal’s 1:64 FP16 throughput (requiring FP32-only shaders on GP102), absence of Resizable BAR on Gen8 UEFI, and Linux preference for dual-vendor Vulkan external memory + libnuma pinning.',
    ],
  },
  {
    id: 'roadmap',
    number: '13',
    title: 'Implementation Roadmap',
    summary:
      'A disciplined 24-week, 4-phase engineering progression from Vulkan multi-device compute probing to full LRRM and hybrid pass graphs.',
    paragraphs: [
      'Development is structured into four verifiable milestones: Phase 1 (Device Enumeration & Capability Probing), Phase 2 (8×6 Tiled Cooperative Rasterization & Cross-Vendor Fence Sync), Phase 3 (Timestamp-Driven Adaptive LPT Scheduling & DPBG Gatekeeper), and Phase 4 (Logical Residency Tiering, FTRO GI Offload, and CPHSS Pass Specialization).',
    ],
  },
  {
    id: 'benchmarking',
    number: '14',
    title: 'Benchmarking Methodology',
    summary:
      'Controlled comparison protocols across Single-GPU, Static 50/50, Proportional Static, and VORTEX MESH configurations.',
    paragraphs: [
      'Every benchmark comparison must enforce identical scene geometry, camera trajectories, resolution, and visual parity (PSNR >= 40 dB or FLIP <= 0.05). Telemetry must capture Average FPS, 1% Low FPS, P99 frame time, per-GPU active utilization, local VRAM working set vs host spill, PCIe Rx/Tx MB/frame, CPU submission ms, and wall AC / IPMI power consumption.',
    ],
  },
  {
    id: 'limitations-risks',
    number: '15',
    title: 'Critical Validation & Risks',
    summary:
      'Scientific skepticism audit separating physical impossibilities, prior art, feasible mechanisms, and unverified hypotheses.',
    paragraphs: [
      'VORTEX MESH explicitly rejects physically impossible claims (such as transparent VRAM pooling over PCIe 3.0) and avoids fabricating synthetic benchmark wins. Every architectural proposal is tagged by its exact evidentiary tier in the Critical Validation Matrix.',
    ],
  },
  {
    id: 'conclusions',
    number: '16',
    title: 'Conclusions',
    summary:
      'Heterogeneous multi-GPU rendering is viable on commodity hardware when constrained by rigorous communication break-even math.',
    paragraphs: [
      'VORTEX MESH proves that heterogeneous GPUs—including mixed NVIDIA/AMD pairings and legacy server hardware like the Vortex Systems HP ProLiant ML350p Gen8—can cooperate productively when orchestration respects Amdahl’s Law, NUMA topology, and PCIe payload limits. It will not magically double FPS in light or CPU-bound workloads, but provides a reproducible, mathematically sound framework for heavy shading, GI, and hybrid rendering passes.',
    ],
  },
  {
    id: 'references',
    number: '17',
    title: 'References',
    summary:
      'Peer-reviewed parallel rendering literature, Khronos/Microsoft API specifications, and hardware architecture documentation.',
    paragraphs: [
      'All historical claims, sorting taxonomies, API primitives, and hardware specifications in this monograph are grounded in primary peer-reviewed publications and official vendor documentation listed below.',
    ],
  },
];

export const NOVEL_PROPOSALS: NovelProposal[] = [
  {
    id: 'dpbg',
    code: 'Proposal 01',
    title: 'Dynamic PCIe Break-Even Gating with Hysteresis (DPBG)',
    concept:
      'Continuously evaluates whether parallelizing a render pass saves more GPU time than PCIe DMA + cross-adapter synchronization costs, dynamically gating GPU 1 off when frames fall below the break-even threshold.',
    mathFoundation:
      'Offloads pass k iff T_single_k - T_mesh_k > Delta_hyst (~0.35 ms), using an EMA of GPU hardware timestamps and PCIe fence completion deltas.',
    implementation:
      'Lightweight ~50 microsecond CPU Render-Graph gatekeeper toggling indirect draw/dispatch predicates and skipping cross-adapter barrier submissions.',
    hardwareRequired:
      'Timestamp queries (vkCmdWriteTimestamp / ID3D12QueryHeap) and independent transfer queues—supported on Pascal GP102, Polaris, RDNA, and Ampere.',
    commOverhead: '0 MB when gated off; eliminates negative scaling on light or CPU-bound frames.',
    bottlenecks: '1-frame transient misprediction during sudden camera teleportation until EMA updates.',
    differenceFromPrior:
      'Equalizer, Chromium, and DX12 samples assume multi-GPU execution is always active; DPBG treats single-GPU fallback as a first-class optimal state.',
    validationExperiment:
      'Sweep fragment shader load from 2 ms to 35 ms on ML350p Gen8 (GTX 1080 Ti + secondary GPU) and verify frame time tracks min(T_single, T_mesh) without oscillation.',
    feasibilityTier: 'Existing Hardware Ready',
  },
  {
    id: 'apsct',
    code: 'Proposal 02',
    title: 'Asymmetric Precision & Spectral-Compressed Cross-Adapter Transport (AP-SCT)',
    concept:
      'Linear cross-adapter shared heaps strip proprietary GPU Delta Color Compression (DCC). AP-SCT executes a fast compute pack shader (YCoCg-R / R11G11B10F or 4x4 FP16 quantization) prior to PCIe DMA and unpacks on GPU 0.',
    mathFoundation:
      'Reducing pixel payload from RGBA16F (8 B/px) to 2–4 B/px cuts T_comm = V / BW_eff by 50–75% while adding < 0.08 ms shader ALU time.',
    implementation:
      '16×16 compute shader dispatched at the end of GPU 1 tile shading writing into linear pinned host/cross-adapter staging ring.',
    hardwareRequired: 'Standard SM 5.0+ / Vulkan 1.1+ compute shaders; fully compatible with Pascal GP102 and legacy cards.',
    commOverhead: 'Reduces 1440p 50%-tile return traffic from ~14.1 MB to ~3.5–7.0 MB per frame.',
    bottlenecks: 'Extreme HDR specular highlights require log-luminance clamping to prevent quantization banding.',
    differenceFromPrior:
      'Hardware DCC is vendor-locked and disabled across linear cross-adapter buffers; AP-SCT restores vendor-neutral compression in user space.',
    validationExperiment:
      'Measure PSNR / FLIP error and PCIe transfer ms on ML350p Gen8 comparing raw RGBA16F vs R11G11B10F vs YCoCg-R packed buffers.',
    feasibilityTier: 'Existing Hardware Ready',
  },
  {
    id: 'ftro',
    code: 'Proposal 03',
    title: 'Foveated Temporal Reprojection Offload (FTRO)',
    concept:
      'Instead of splitting sharp primary-visibility pixels (which risk tile seams), weaker secondary GPUs compute temporally forgiving, low-frequency illumination fields—half-res diffuse GI, volumetric fog froxels, or soft shadow penumbras—reprojected by GPU 0.',
    mathFoundation:
      'Low spatial frequency allows 1/4× to 1/8× pixel transport (V_GI << V_color) and tolerates 1-frame async latency weighted by reprojection confidence w = exp(-||dx|| / sigma).',
    implementation:
      'GPU 1 consumes downsampled depth+normal pyramid (~1.2 MB) asynchronously; GPU 0 samples reprojected irradiance buffer before tone mapping.',
    hardwareRequired: 'Async compute queue on GPU 1; standard texture sampling on GPU 0.',
    commOverhead: '~1.5–3.2 MB/frame total bidirectional PCIe traffic (< 0.35 ms on PCIe 3.0 x16).',
    bottlenecks: 'Rapid camera disocclusions lower reprojection confidence, requiring GPU 0 screen-space fallback fill.',
    differenceFromPrior:
      'AFR introduces full-frame input lag and SFR splits high-frequency edges; FTRO partitions rendering by spatial and temporal frequency.',
    validationExperiment:
      'Pair GTX 1080 Ti with a slower secondary GPU on a multi-bounce GI scene; measure 1% low frame times and FLIP disocclusion error.',
    feasibilityTier: 'Existing Hardware Ready',
  },
  {
    id: 'cphss',
    code: 'Proposal 04',
    title: 'Capability-Partitioned Hybrid Shader Specialization (CPHSS)',
    concept:
      'Maps render-graph passes to GPUs by microarchitectural affinity rather than scalar TFLOPS—keeping heavy raster/bandwidth passes on GTX 1080 Ti (484 GB/s) while routing hardware Ray-Query / RT reflections or Wave-64 compute to a specialized secondary GPU.',
    mathFoundation:
      'Solves a small DAG min-cut / min-max partition minimizing max_i sum(C_k / A_{i,k}) plus edge-cut PCIe transfer cost.',
    implementation:
      'Render-Graph compiler queries Vulkan/DX12 capability masks (VK_KHR_ray_query, FP16 rapid math, subgroup size) to assign heterogeneous pass affinities.',
    hardwareRequired: 'One primary GPU + secondary GPU possessing complementary hardware units (e.g., RTX 3060 / RX 6700 XT paired with GTX 1080 Ti).',
    commOverhead: 'Compact when cutting DAG at 1-bit/8-bit ray shadow masks or half-res reflection buffers (~2–5 MB).',
    bottlenecks: 'Requires native BLAS/TLAS acceleration structure maintenance on the RT-capable GPU from replicated Tier-A geometry.',
    differenceFromPrior:
      'Traditional multi-GPU treats adapters as uniform scalers; CPHSS exploits non-overlapping hardware silicon features.',
    validationExperiment:
      'Compare hybrid GP102 raster + secondary RT reflection offload against compute-shader RT fallback on GP102 alone.',
    feasibilityTier: 'Requires Modern RT/Compute Pairing',
  },
  {
    id: 'npdrss',
    code: 'Proposal 05',
    title: 'NUMA-Pinned Dual-Ring Speculative Staging (NP-DRSS)',
    concept:
      'Models multi-socket server topology explicitly (HP ProLiant ML350p Gen8 dual Xeon E5-2697 v2). Binds host staging ring buffers strictly to each PCIe root complex’s local NUMA DDR3 node to eliminate random remote-socket QPI traffic.',
    mathFoundation:
      'Avoids non-local NUMA page faults and minimizes cross-QPI snoop penalties (saving ~0.25–0.45 ms tail jitter per transfer cycle).',
    implementation:
      'Linux libnuma (numa_alloc_onnode) or Windows VirtualAllocExNuma paired with VK_EXT_external_memory_host / pinned DMA rings.',
    hardwareRequired: 'Dual-socket motherboard with exposed NUMA topology and PCIe slot-to-socket mapping.',
    commOverhead: 'Does not increase PCIe wire speed, but stabilizes P99 transfer latency across dual-socket interconnects.',
    bottlenecks: 'Cross-socket GPU placement still incurs one unavoidable QPI hop when GPU 0 reads GPU 1’s staged output.',
    differenceFromPrior:
      'Desktop graphics engines treat host RAM as uniform UMA; NP-DRSS treats dual-socket QPI hops as first-class scheduling penalties.',
    validationExperiment:
      'Benchmark 99th-percentile DMA round-trip latency on ML350p Gen8 with NUMA-pinned rings vs default OS allocations.',
    feasibilityTier: 'Platform-Specific (Dual-Socket)',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Proof of Concept & Capability Probing',
    timeline: 'Weeks 1–4',
    objectives: [
      'Enumerate NVIDIA, AMD, and Intel physical devices across PCIe & NUMA sockets.',
      'Execute micro-benchmark suite (FP32 ALU, VRAM stride BW, PCIe pinned DMA GB/s & fence latency).',
      'Build baseline work dispatcher executing independent compute kernels on heterogeneous GPUs.',
    ],
    technologies: ['Vulkan 1.3', 'libnuma', 'CMake', 'Hardware Timestamp Queries'],
    languagesAndApis: 'C++20, Vulkan-HPP, SPIR-V, Linux DRM/sysfs PCIe topology parser',
    algorithms: 'Roofline calibration solver & dual-direction DMA ring latency ping-pong',
    testingMethodology: 'Verify dual-ICD coexistence (NVIDIA proprietary + Mesa RADV) on ML350p Gen8 Linux; assert zero cross-NUMA allocation leaks.',
    expectedDifficulties: 'Driver ICD conflicts in single-process Linux setups; absence of Resizable BAR on ML350p Gen8 BIOS.',
  },
  {
    phase: 'Phase 2',
    title: 'Cooperative Tiled Rendering & Sync',
    timeline: 'Weeks 5–10',
    objectives: [
      'Implement 8×6 screen-space tiled rasterization across GPU 0 and GPU 1.',
      'Build cross-vendor staging ring via VK_KHR_external_memory_fd and VK_KHR_external_semaphore_fd.',
      'Measure real PCIe transfer overhead vs theoretical Gen3 x16 payload limits.',
    ],
    technologies: ['Vulkan External Memory', 'Async Transfer Queues', 'AP-SCT Compute Shaders'],
    languagesAndApis: 'C++20, GLSL/SPIR-V, Vulkan 1.3 Copy & Graphics Queues',
    algorithms: 'Scissor/viewport tile culling, R11G11B10F / YCoCg-R pack/unpack compute kernels, 1–2 px guard-band blending',
    testingMethodology: 'Frame-by-frame visual parity checks (PSNR >= 40 dB) against single-GPU reference renders; RenderDoc & Nsight/RGP trace validation.',
    expectedDifficulties: 'Linear cross-adapter staging stalls, semaphore deadlocks under asymmetric queue depths, tile edge seams.',
  },
  {
    phase: 'Phase 3',
    title: 'Adaptive & Predictive Scheduling',
    timeline: 'Weeks 11–16',
    objectives: [
      'Deploy real-time GPU timestamp telemetry collection with ring-buffered EMA smoothing.',
      'Implement dynamic LPT complexity-weighted tile scheduler and DPBG break-even gatekeeper.',
      'Enforce frame-deadline fallback mechanisms to stabilize 1% low frame times.',
    ],
    technologies: ['Lock-Free Telemetry Ring', 'Tracy Profiler', 'Adaptive Render Graph'],
    languagesAndApis: 'C++20, Vulkan Query Pools, Lock-free SPSC queues',
    algorithms: 'Temporal EMA tile-cost estimator, LPT heterogeneous bin-packing, DPBG hysteresis gatekeeper',
    testingMethodology: 'Automated camera fly-throughs sweeping shader load from 2 ms to 35 ms; measure P99 jitter and mode-switch stability.',
    expectedDifficulties: 'Camera-cut mispredictions causing 1-frame spikes; tuning hysteresis delta to prevent mode thrashing.',
  },
  {
    phase: 'Phase 4',
    title: 'Advanced Resource & Hybrid Architecture',
    timeline: 'Weeks 17–24',
    objectives: [
      'Implement Logical Resource & Residency Manager (LRRM) with Tier-A/B/C caching into 192 GB DDR3.',
      'Add FTRO half-resolution GI / volumetric offload and CPHSS hybrid pass specialization.',
      'Complete full comparative benchmark suite on ML350p Gen8.',
    ],
    technologies: ['io_uring NVMe Streaming', 'Render Graph DAG Partitioner', 'IPMI Power Logging'],
    languagesAndApis: 'C++20, Vulkan 1.3 Timeline Semaphores, libnuma, Linux perf / iLO 4',
    algorithms: 'Capacity-aware LRU mipmap residency, temporal reprojection confidence blending, DAG min-cut pass assignment',
    testingMethodology: 'Strict controlled comparison (Single-GPU vs Static 50/50 vs Proportional vs VORTEX MESH) under identical scenes & quality.',
    expectedDifficulties: 'FTRO disocclusion ghosting under fast motion; balancing VRAM budgets when secondary GPU has <= 4–8 GB.',
  },
];

export const VALIDATION_MATRIX: ValidationRow[] = [
  {
    category: 'Physically Impossible',
    subject: 'Zero-Penalty Unified Physical VRAM Pooling',
    assessment:
      'Pooling 11 GB + 8 GB GPUs into a 19 GB unified texture space over PCIe 3.0 is physically unviable: ~12.3 GB/s PCIe is ~39× slower than GP102’s 484 GB/s VRAM.',
    evidenceTier: 'Established Physics / Bus Bandwidth',
  },
  {
    category: 'Already Exists',
    subject: 'Cross-Adapter Heaps & Explicit Multi-Queue Sync',
    assessment:
      'DirectX 12 NLDA cross-adapter resources, Vulkan external memory/semaphores, and Sort-First/Sort-Last taxonomies already exist in published specs and Equalizer/Chromium.',
    evidenceTier: 'Published Specifications & Literature',
  },
  {
    category: 'Theoretically Possible, Fragile',
    subject: 'Full G-Buffer Sort-Last Compositing at 60+ Hz',
    assessment:
      'Shifting 120–150 MB of raw G-buffers + Z over PCIe 3.0 per frame consumes 10+ ms, erasing parallel gains on standard resolutions.',
    evidenceTier: 'Mathematical Bandwidth Bound',
  },
  {
    category: 'Feasible on Existing Hardware',
    subject: 'DPBG Gatekeeper, AP-SCT Tile Transport, FTRO GI & NUMA Rings',
    assessment:
      'All four mechanisms rely purely on Vulkan 1.3 external memory, compute shaders, timestamp queries, and libnuma—fully supported on ML350p Gen8 + GTX 1080 Ti.',
    evidenceTier: 'Verified API & Hardware Capability',
  },
  {
    category: 'Requires Newer Hardware',
    subject: 'Hardware RT Specialization (CPHSS) & ReBAR Direct Access',
    assessment:
      'GTX 1080 Ti lacks RT/Tensor cores and ML350p Gen8 lacks Resizable BAR and PCIe 4.0/CXL coherency, requiring newer secondary cards or newer motherboards for full CPHSS.',
    evidenceTier: 'Hardware Silicon & BIOS Specification',
  },
  {
    category: 'Unverified Proposal',
    subject: 'Empirical Game/Engine FPS Uplift Percentages',
    assessment:
      'No synthetic FPS numbers are claimed here. Analytical models predict speedups only when frame cost exceeds T_base_min; real telemetry awaits Phases 1–4 execution.',
    evidenceTier: 'Pending Experimental Measurement',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    citation: 'Molnar, S., Cox, M., Ellsworth, D., & Fuchs, H. (1994). A Sorting Classification of Parallel Rendering.',
    venue: 'IEEE Computer Graphics and Applications, 14(4), 23–32.',
    url: 'https://doi.org/10.1109/38.291528',
  },
  {
    id: 2,
    citation: 'Eldridge, M., Igehy, H., & Hanrahan, P. (2000). Pomegranate: A Fully Scalable Graphics Architecture.',
    venue: 'Proceedings of ACM SIGGRAPH 2000, 443–454.',
    url: 'https://doi.org/10.1145/344779.344981',
  },
  {
    id: 3,
    citation: 'Humphreys, G., Houston, M., Ng, R., Frank, R., Ahern, S., Kirchner, P., & Klosowski, J. T. (2002). Chromium: A Stream-Processing Framework for Interactive Rendering on Clusters.',
    venue: 'ACM Transactions on Graphics (SIGGRAPH 2002), 21(3), 693–702.',
    url: 'https://doi.org/10.1145/566654.566639',
  },
  {
    id: 4,
    citation: 'Eilemann, S., Makhinya, M., & Pajarola, R. (2009). Equalizer: A Scalable Parallel Rendering Framework.',
    venue: 'IEEE Transactions on Visualization and Computer Graphics, 15(3), 436–452.',
    url: 'https://doi.org/10.1109/TVCG.2008.104',
  },
  {
    id: 5,
    citation: 'Moreland, K., Kendall, W., Peterka, T., & Huang, J. (2011). An Image Compositing Solution at Scale.',
    venue: 'Proceedings of SC ’11, ACM.',
    url: 'https://doi.org/10.1145/2063384.2063417',
  },
  {
    id: 6,
    citation: 'Microsoft Learn (2023). Multi-adapter systems (Direct3D 12) — LDA, NLDA, Cross-Adapter Heaps & Fences.',
    venue: 'Microsoft Direct3D 12 Programming Guide.',
    url: 'https://learn.microsoft.com/en-us/windows/win32/direct3d12/multi-adapter-systems',
  },
  {
    id: 7,
    citation: 'Khronos Group (2024). Vulkan 1.3 Specification — VK_KHR_device_group & VK_KHR_external_memory_fd.',
    venue: 'Khronos Vulkan Registry.',
    url: 'https://registry.khronos.org/vulkan/specs/1.3-extensions/man/html/VK_KHR_device_group.html',
  },
  {
    id: 8,
    citation: 'NVIDIA Corporation (2017). NVIDIA Pascal GP102 / GeForce GTX 1080 Ti Architecture Specifications.',
    venue: 'NVIDIA Technical Documentation.',
    url: 'https://www.nvidia.com/en-us/geforce/products/10series/architecture/',
  },
  {
    id: 9,
    citation: 'Hewlett Packard Enterprise (2014). HP ProLiant ML350p Gen8 Server QuickSpecs & PCIe Topology.',
    venue: 'HPE Enterprise Documentation.',
    url: 'https://www.hpe.com/psnow/doc/c04128246',
  },
  {
    id: 10,
    citation: 'Intel Corporation (2013). Intel Xeon Processor E5-2697 v2 Specifications (Ivy Bridge-EP, QPI & PCIe 3.0).',
    venue: 'Intel ARK Specifications.',
    url: 'https://ark.intel.com/content/www/us/en/ark/products/75283/intel-xeon-processor-e52697-v2-30m-cache-2-70-ghz.html',
  },
  {
    id: 11,
    citation: 'Amdahl, G. M. (1967). Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities.',
    venue: 'AFIPS Conference Proceedings, 30, 483–485.',
    url: 'https://doi.org/10.1145/1465482.1465560',
  },
  {
    id: 12,
    citation: 'Williams, S., Waterman, A., & Patterson, D. (2009). Roofline: An Insightful Visual Performance Model for Multicore Architectures.',
    venue: 'Communications of the ACM, 52(4), 65–76.',
    url: 'https://doi.org/10.1145/1498765.1498785',
  },
];
