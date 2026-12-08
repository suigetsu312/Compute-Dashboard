import {
  Card,
  CardContent,
  Stack,
  Typography,
  Divider,
  Alert,
} from "@mui/material";

import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";

import type { GpuMetrics } from "../types/gpu";
import { GpuCard } from "./GpuCard";

interface NodeCardProps {
  nodeId: string;
  gpus: GpuMetrics[];
}

export function NodeCard({
  nodeId,
  gpus,
}: NodeCardProps) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center" }}
          >
            <DnsOutlinedIcon color="primary" />

            <Typography variant="h6">
              {nodeId}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ ml: "auto" }}
            >
              {gpus.length} GPUs
            </Typography>
          </Stack>

          <Divider />

          {gpus.length === 0 && (
            <Alert severity="warning">
              No GPU data available
            </Alert>
          )}

          <Stack spacing={3} divider={<Divider />}>
            {gpus.map((gpu) => (
              <GpuCard
                key={gpu.index}
                gpu={gpu}
              />
            ))}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}