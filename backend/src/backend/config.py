import os
from dotenv import load_dotenv


def load_nodes() -> dict[str, str]:
    load_dotenv()
    nodes = {}

    raw_nodes = os.getenv("GPU_NODES", "")

    pairs = raw_nodes.split(",")
    for pair in pairs:
        pair = pair.strip()

        if not pair:
            continue

        node_id, address = pair.split("=", 1)
        nodes[node_id] = address
    return nodes