# Hands‑on (Week 3)

## Lab 1 — Auto‑ingest pipeline with Snowpipe
**Goal**: land CSV/Parquet files into a RAW table automatically.

**Steps**
1. Create file format + external stage
2. Create RAW table
3. Create PIPE with AUTO_INGEST = TRUE
4. Configure cloud notifications (S3/SNS, Azure Event Grid, GCS Pub/Sub)
5. Validate loads:
   - row counts
   - bad file handling
   - duplicate protection (file name tracking)

**Validation query**
```sql
SELECT
  COUNT(*) AS rows_loaded,
  MIN(load_ts) AS first_load,
  MAX(load_ts) AS last_load
FROM raw_sales;
```

---

## Lab 2 — Incremental loads using Streams
**Goal**: process only newly arrived rows from RAW into CURATED.

**Steps**
1. Create a stream on RAW
```sql
CREATE OR REPLACE STREAM strm_raw_sales ON TABLE raw_sales;
```
2. Create curated table
3. MERGE only from stream
```sql
MERGE INTO curated_sales t
USING (
  SELECT order_id, order_ts, amount
  FROM strm_raw_sales
) s
ON t.order_id = s.order_id
WHEN MATCHED THEN UPDATE SET
  t.order_ts = s.order_ts,
  t.amount = s.amount
WHEN NOT MATCHED THEN INSERT (order_id, order_ts, amount)
VALUES (s.order_id, s.order_ts, s.amount);
```

---

## Lab 3 — Scheduled transformations with Tasks
**Goal**: run your merge automatically every hour.

**Steps**
1. Create task (hourly)
2. Resume task
```sql
ALTER TASK task_curate_sales RESUME;
```
3. Monitor task history
```sql
SELECT *
FROM TABLE(INFORMATION_SCHEMA.TASK_HISTORY())
ORDER BY SCHEDULED_TIME DESC;
```

---

## Mini‑Project (week3)
Build a **RAW → CURATED → MART** flow:
- RAW: files auto-ingested via Snowpipe
- CURATED: incremental merges using Streams
- MART: aggregated metrics (daily revenue, top products, etc.)
