import asyncio
from contextlib import asynccontextmanager

from fastapi import FastAPI

from .config import load_nodes
from .collector import Collector
from .models import GpuMetrics


collector = Collector(load_nodes())


@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(collector.run())

    try:
        yield
    finally:
        task.cancel()

        try:
            await task
        except asyncio.CancelledError:
            pass


app = FastAPI(lifespan=lifespan)


@app.get("/api/nodes")
async def get_nodes() -> dict[str, list[GpuMetrics]]:
    return collector.get_snapshot()