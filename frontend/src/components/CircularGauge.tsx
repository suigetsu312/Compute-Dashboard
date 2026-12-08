import { Box, Stack, Typography, CircularProgress } from "@mui/material";

interface CircularGaugeProps {
  value: number;
  label: string;
  color?: "primary" | "secondary";
  size?: number;
}

export function CircularGauge({
  value,
  label,
  color = "primary",
  size = 100,
}: CircularGaugeProps) {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <Stack spacing={1} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          position: "relative",
          display: "inline-flex",
        }}
      >
        <CircularProgress
          variant="determinate"
          value={100}
          size={size}
          thickness={3}
          aria-hidden="true"
          sx={{ color: "action.hover" }}
        />

        <CircularProgress
          variant="determinate"
          value={percent}
          size={size}
          thickness={3}
          color={color}
          aria-label={label}
          sx={{
            position: "absolute",
            inset: 0,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6" sx={{ fontVariantNumeric: "tabular-nums" }}>
            {percent.toFixed(1)}%
          </Typography>
        </Box>
      </Box>

      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  );
}
