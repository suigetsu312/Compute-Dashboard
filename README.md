# GPU Dashboard

監控多台主機上的 GPU 使用率與顯示記憶體用量。FastAPI 從各節點收集資料，React 儀表板顯示最新數值。節點暫時無法連線時，畫面會保留上一次的數值並標示為 `STALE`。

## 啟動

需要 Docker Compose，以及至少一台提供 `GET /metrics` 的 GPU 節點。

1. 複製設定範本。

   ```sh
   cp backend/.env.example backend/.env
   ```

2. 編輯 `backend/.env`，將 `GPU_NODES` 設為後端容器可連線的節點位址，例如 `GPU_NODES=node01=192.168.1.10:9000,node02=192.168.1.11:9000`。若 metrics 服務跑在 Docker 主機上，可使用 `host.docker.internal` 搭配實際連接埠。

3. 建置並啟動服務。

   ```sh
   docker compose up -d --build
   ```

開啟 [http://localhost:8010](http://localhost:8010) 查看儀表板。最新的節點資料可從 [`/api/nodes`](http://localhost:8010/api/nodes) 取得。

## GPU 節點資料格式

每個節點的 `/metrics` 回傳 JSON 陣列，每張 GPU 對應一筆資料。`gpu_util` 使用百分比，`memory_used` 和 `memory_total` 使用位元組。

```json
[
  {
    "index": 0,
    "name": "NVIDIA RTX 4090",
    "gpu_util": 42,
    "memory_used": 4294967296,
    "memory_total": 25769803776
  }
]
```
