# Snowflake Focus: Streams, Tasks, External Stages & Connectors

![Snowflake semi-structured support](/assets/week3_snowflake_semistructured.png)

## External stages (S3 / Azure Blob / GCS)
External stages let Snowflake read files directly from cloud storage.

**When to use**
- landing zone for ingestion (Snowpipe/COPY)
- data exchange with other platforms
- long-term archival reads

**Good practice**
- least-privilege access
- separate stages per domain (finance, sales, etc.)
- track file lineage using METADATA$FILENAME

---

## Streams (incremental change capture inside Snowflake)
Streams track changes (inserts/updates/deletes) on a table so downstream jobs can process **only deltas**.

**Example**
```sql
CREATE OR REPLACE STREAM strm_raw_sales ON TABLE raw_sales;
```

When you query the stream, you get change records since last consumption.

---

## Tasks (scheduling & orchestration inside Snowflake)
Tasks run SQL on schedules or when upstream tasks complete.

**Example**
```sql
CREATE OR REPLACE TASK task_curate_sales
  WAREHOUSE = compute_wh
  SCHEDULE = 'USING CRON 0 * * * * America/Chicago'
AS
MERGE INTO curated_sales t
USING (
  SELECT order_id, order_ts, amount
  FROM raw_sales
) s
ON t.order_id = s.order_id
WHEN MATCHED THEN UPDATE SET
  t.order_ts = s.order_ts,
  t.amount = s.amount
WHEN NOT MATCHED THEN INSERT (order_id, order_ts, amount)
VALUES (s.order_id, s.order_ts, s.amount);
```

---

## Connectors overview (what people usually mean)
Connectors help bring data from SaaS/DBs to Snowflake:
- Managed ELT tools (Fivetran, Matillion, Informatica, ADF, dbt)
- Custom ingestion using APIs + cloud storage + Snowpipe
- Streaming via Kafka connectors (write to storage or directly to Snowflake where applicable)

**Selection tips**
- choose managed connectors for speed and reliability
- choose custom when data contracts/security are complex
- keep RAW consistent regardless of tool
