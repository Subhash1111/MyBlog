# Pipeline Design Principles

![Orchestration + ETL flow example](/assets/week3_airflow_etl.png)

## The 7 principles that keep pipelines stable

### 1) Idempotency (safe re-runs)
A pipeline should produce the same result even if re-run.
- Use MERGE / upserts
- Store checkpoints (load_id, watermark)

### 2) Clear contracts
Define input/output clearly:
- expected schema
- required columns
- null rules
- freshness SLA

### 3) Observability by default
Track:
- row counts (source vs target)
- load duration
- error rates
- data quality checks (null %, duplicates)

### 4) Incremental first
Prefer incremental models:
- only process new/changed data
- avoid full reloads unless required

### 5) Separation of concerns
- ingest (raw landing)
- transform (curated)
- serve (marts/semantic)

### 6) Backfill strategy
Plan for “what if we need to recompute last 30 days?”
- keep raw immutable
- partition your curated tables
- version transformation logic

### 7) Cost controls
- right-size compute
- schedule heavy jobs off-peak
- use clustering/partitioning wisely

## Pipeline “anti-patterns” to avoid
- hard-coded file names
- no retry/backoff
- overwriting raw data
- mixing ingestion + business logic in one step
