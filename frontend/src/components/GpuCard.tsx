import type { GpuMetrics } from "../types/gpu";
import { CircularGauge } from "./CircularGauge";

import {
  Box,
  Stack,
  Typography,
  Chip,
} from "@mui/material";

interface GpuCardProps {
  gpu: GpuMetrics;
}

export function GpuCard({ gpu }: GpuCardProps) {
  const memoryPercent =
    gpu.memory_total > 0
      ? gpu.memory_used / gpu.memory_total * 100
      : null;

  const usedGiB = gpu.memory_used / 1024 ** 3;
  const totalGiB = gpu.memory_total / 1024 ** 3;

  return (
    <Stack spacing={2}>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Typography variant="subtitle1">
          {gpu.name}
        </Typography>

        <Chip
          label={gpu.state.toUpperCase()}
          color={gpu.state === "live" ? "success" : "warning"}
          size="small"
          variant="outlined"
        />
      </Stack>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 3,
          py: 2,
        }}
      >
        <CircularGauge
          value={gpu.gpu_util}
          label="GPU Load"
        />

        {memoryPercent !== null ? (
          <CircularGauge
            value={memoryPercent}
            label="VRAM Usage"
            color="secondary"
          />
        ) : (
          <Typography>VRAM N/A</Typography>
        )}
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: "center" }}
      >
        {usedGiB.toFixed(2)} / {totalGiB.toFixed(2)} GiB
      </Typography>
    </Stack>
  );
}
