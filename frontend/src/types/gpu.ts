export type GpuState = "live" | "stale";

export interface GpuMetrics {
    index: number;
    name: string;
    gpu_util: number;
    memory_used: number;
    memory_total: number;
    timestamp: number;
    state: GpuState;
}

export type NodeSnapshot = Record<string, GpuMetrics[]>;