# Data Ingestion Patterns

![Data ingestion reference architecture](/assets/week3_ingestion_reference_arch.png)

## 1) File-based ingestion (landing zone → warehouse)
Best when sources produce files:
- drop files into S3 / Azure Blob / GCS
- ingest using **Snowpipe** or scheduled COPY

**Key design points**
- partition folders by date/time (e.g., `.../dt=2026-01-06/`)
- include file-level metadata (source, load_id)
- keep raw immutable (reprocess anytime)

## 2) CDC ingestion (database changes)
Best when you need row-level changes from OLTP:
- Debezium, DMS, GoldenGate, Fivetran, Qlik Replicate

**Key design points**
- store CDC in RAW with operation types (I/U/D)
- use merge strategy into curated tables
- handle out-of-order events using commit timestamps

## 3) Event streaming ingestion
Best for user/product events:
- Kafka / Kinesis / Event Hubs → staging → curated

**Key design points**
- define schema evolution strategy (versioned events)
- deduplicate by event_id
- watermarking for late arrivals

## 4) API ingestion (pull-based)
Best for SaaS (Salesforce, ServiceNow, etc.)
- schedule pulls
- store responses as JSON
- parse into curated models

**Key design points**
- rate limits + retries
- incremental extraction using updated_at/next_page tokens
- idempotent loads

## Golden rule
No matter which pattern you choose, always separate:
**Landing/RAW** → **Curated/ODS** → **Analytics/Marts**
