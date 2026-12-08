import asyncio
import time

import httpx

from .models import GpuMetrics, GpuState
from .config import load_nodes


class Collector:
    def __init__(
        self,
        nodes: dict[str, str],
        poll_interval: float = 1.0,
        request_timeout: float = 2.0,
    ):
        self._nodes = nodes
        self._poll_interval = poll_interval
        self._request_timeout = request_timeout

        self._snapshot: dict[str, list[GpuMetrics]] = {
            node_id: [] for node_id in nodes
        }

    async def fetch_node(
        self,
        client: httpx.AsyncClient,
        address: str,
    ) -> list[GpuMetrics]:
        response = await client.get(f"http://{address}/metrics")
        response.raise_for_status()

        data = response.json()
        timestamp = time.time()

        return [
            GpuMetrics(
                **item,
                timestamp=timestamp,
                state=GpuState.LIVE,
            )
            for item in data
        ]

    async def collect_once(
        self,
        client: httpx.AsyncClient,
    ) -> None:
        tasks = [
            self.fetch_node(client, address)
            for address in self._nodes.values()
        ]

        results = await asyncio.gather(
            *tasks,
            return_exceptions=True,
        )
        
        next_snapshot: dict[str, list[GpuMetrics]] = {}

        for node_id, result in zip(self._nodes, results):
            if isinstance(result, asyncio.CancelledError):
                raise result

            if isinstance(result, Exception):
                previous = self._snapshot.get(node_id, [])

                stale_gpus: list[GpuMetrics] = []

                for gpu in previous:
                    stale_gpu = gpu.model_copy(
                        update={"state": GpuState.STALE}
                    )
                    stale_gpus.append(stale_gpu)

                next_snapshot[node_id] = stale_gpus

            else:
                next_snapshot[node_id] = result

        self._snapshot = next_snapshot
    async def run(self) -> None:
        async with httpx.AsyncClient(
            timeout=self._request_timeout
        ) as client:
            while True:
                await self.collect_once(client)
                print(self.get_snapshot())
                await asyncio.sleep(self._poll_interval)

    def get_snapshot(self) -> dict[str, list[GpuMetrics]]:
        return self._snapshot


