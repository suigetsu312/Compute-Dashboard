from pydantic import BaseModel, ConfigDict
from enum import StrEnum

class GpuState(StrEnum):
    LIVE = "live"
    STALE = "stale"

class GpuMetrics(BaseModel):
    model_config = ConfigDict(frozen=True)

    index: int
    name: str
    gpu_util: int
    memory_used: int
    memory_total: int
    timestamp: float
    state: GpuState = GpuState.LIVE