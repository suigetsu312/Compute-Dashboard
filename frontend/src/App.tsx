import {
  Box,
  Container,
  Stack,
  Typography,
  LinearProgress,
  Alert,
} from "@mui/material";

import { useNodes } from "./hooks/useNodes";
import { NodeCard } from "./components/NodeCard";

function App() {
  const { nodes, loading, error, lastUpdated } = useNodes();

  return (
    <>
      {loading && <LinearProgress />}

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Compute Dashboard
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Last updated:{" "}
            {lastUpdated === null
              ? "Never"
              : new Date(lastUpdated).toLocaleTimeString()}
          </Typography>

          {error && (
            <Alert severity="error">{error}</Alert>
          )}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
              gap: 3,
              alignItems: "start",
            }}
          >
            {Object.entries(nodes).map(([nodeId, gpus]) => (
              <NodeCard
                key={nodeId}
                nodeId={nodeId}
                gpus={gpus}
              />
            ))}
          </Box>
        </Stack>
      </Container>
    </>
  );
}

export default App;