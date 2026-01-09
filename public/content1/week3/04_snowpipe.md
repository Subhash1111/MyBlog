# Snowflake Focus: Snowpipe (Auto‑Ingest)

![ETL/ELT context](/assets/week3_dw_etl_elt_semistructured.png)

## What is Snowpipe?
Snowpipe is Snowflake’s **continuous data ingestion** service for files arriving in external stages (S3 / Azure Blob / GCS).  
It automatically loads new files into Snowflake with minimal latency.

## Typical architecture
1. Source writes files to cloud storage
2. Cloud event triggers notification (S3/SNS, Azure Event Grid, GCS Pub/Sub)
3. Snowpipe picks up the file and executes COPY INTO

## Snowpipe vs scheduled COPY
- **Snowpipe**: near real-time, event-driven, serverless ingestion
- **Scheduled COPY**: fixed intervals, easier to control batching

## Example: create stage + file format
```sql
CREATE OR REPLACE FILE FORMAT ff_csv
  TYPE = CSV
  FIELD_OPTIONALLY_ENCLOSED_BY = '"'
  SKIP_HEADER = 1;

CREATE OR REPLACE STAGE stg_sales
  URL='s3://my-bucket/sales/'
  FILE_FORMAT = ff_csv;
```

## Example: create target table + pipe
```sql
CREATE OR REPLACE TABLE raw_sales (
  order_id STRING,
  order_ts TIMESTAMP,
  amount NUMBER(10,2),
  source_file STRING,
  load_ts TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

CREATE OR REPLACE PIPE pipe_sales
  AUTO_INGEST = TRUE
AS
COPY INTO raw_sales (order_id, order_ts, amount, source_file)
FROM (
  SELECT
    t.$1, t.$2::timestamp, t.$3::number(10,2),
    METADATA$FILENAME
  FROM @stg_sales t
);
```

## Practical checklist
- File naming convention + partitions
- Dead-letter handling for bad files
- Data validation (row counts, null checks)
- Reprocessing: keep raw immutable
