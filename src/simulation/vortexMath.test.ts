import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildComplexityGrid,
  estimateTransferVolumeMB,
  simulateVortexMesh,
  type SimulationInput,
} from './vortexMath';

const baseInput: SimulationInput = {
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
};

test('complexity grid normalizes to 48 total units across 8x6 tiles', () => {
  const grid = buildComplexityGrid(0.8);
  assert.equal(grid.length, 48);
  const sum = grid.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 48) < 1e-6);
});

test('single-gpu baseline assigns 100% of tiles to GPU 0 with zero PCIe transfer', () => {
  const res = simulateVortexMesh({ ...baseInput, strategy: 'single-gpu' });
  assert.equal(res.primarySharePercent, 100);
  assert.equal(res.secondarySharePercent, 0);
  assert.equal(res.transferVolumeMB, 0);
  assert.equal(res.speedupVsSingle, 1.0);
  assert.ok(res.tiles.every((t) => t.assignedGpu === 0));
});

test('vortex-mesh-adaptive outperforms naive static-equal split on asymmetric GPUs under skewed load', () => {
  const staticEqual = simulateVortexMesh({
    ...baseInput,
    secondaryGpuId: 'gtx-970-4g',
    strategy: 'static-equal',
  });
  const adaptive = simulateVortexMesh({
    ...baseInput,
    secondaryGpuId: 'gtx-970-4g',
    strategy: 'vortex-mesh-adaptive',
  });
  assert.ok(adaptive.predictedFrameTimeMs < staticEqual.predictedFrameTimeMs);
  assert.ok(adaptive.loadImbalanceMs < staticEqual.loadImbalanceMs);
});

test('break-even gating falls back to primary GPU when workload is too light to justify PCIe transfer', () => {
  const lightFrame = simulateVortexMesh({
    ...baseInput,
    interconnectId: 'pcie3-x8-secondary',
    baseFrameWorkMs: 2.0,
    dmaOverlapFactor: 0.0,
    compressionRatio: 1.0,
  });
  assert.equal(lightFrame.gatedToSingleGpu, true);
  assert.equal(lightFrame.secondarySharePercent, 0);
  assert.equal(lightFrame.transferVolumeMB, 0);
});

test('cross-socket QPI interconnect increases communication latency compared to same-socket PCIe', () => {
  const sameSocket = simulateVortexMesh({
    ...baseInput,
    interconnectId: 'pcie3-x16-same-socket',
    strategy: 'proportional-static',
  });
  const crossQpi = simulateVortexMesh({
    ...baseInput,
    interconnectId: 'pcie3-x16-cross-qpi',
    strategy: 'proportional-static',
  });
  assert.ok(crossQpi.communicationTimeMs > sameSocket.communicationTimeMs);
});

test('transfer volume estimator scales monotonically with secondary share and inversely with compression', () => {
  const vLow = estimateTransferVolumeMB(1920, 1080, 0.25, 'hybrid-sfr-tiles', 1.0);
  const vHigh = estimateTransferVolumeMB(1920, 1080, 0.5, 'hybrid-sfr-tiles', 1.0);
  const vCompressed = estimateTransferVolumeMB(1920, 1080, 0.5, 'hybrid-sfr-tiles', 2.0);
  assert.ok(vHigh > vLow);
  assert.ok(Math.abs(vCompressed * 2 - vHigh) < 1e-6);
});
