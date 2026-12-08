import { useState, useEffect } from "react";
import { fetchNodes } from "../api/nodes";
import type { NodeSnapshot } from "../types/gpu";

export interface UseNodesOptions {
  interval?: number;
  timeout?: number;
}

export interface UseNodesResult {
  nodes: NodeSnapshot;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

export function useNodes({
  interval = 1000,
  timeout = 3000,
}: UseNodesOptions = {}): UseNodesResult {
  const [nodes, setNodes] = useState<NodeSnapshot>({});

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    async function load(): Promise<void> {
      if (controller.signal.aborted) return;
      try {
        const signal = AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(timeout),
        ]);


        const data = await fetchNodes(signal);
        if (controller.signal.aborted) return;

        setNodes(data);
        setError(null);
        setLastUpdated(Date.now());
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          timer = setTimeout(load, interval);
        }
      }
    }

    void load();

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [interval, timeout]);
  return {
    nodes,
    loading,
    error,
    lastUpdated,
  };
}
