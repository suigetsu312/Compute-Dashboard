import type { NodeSnapshot } from "../types/gpu";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export async function fetchNodes(
    signal?: AbortSignal
): Promise<NodeSnapshot> {
    const response = await fetch(`${API_BASE_URL}/nodes`, {
        signal,
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
}