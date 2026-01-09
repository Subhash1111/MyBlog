# Batch vs Streaming Ingestion

![Spark Streaming overview](/assets/week3_spark_streaming.png)

## What “batch” really means
Batch ingestion loads data in **chunks** (hourly, daily, etc.). It’s ideal when:
- source systems export files periodically (CSV/Parquet)
- you can tolerate **latency** (minutes to hours)
- transformations are heavy and you want predictable windows

**Common batch tools**: ADF / Airflow, dbt, Spark batch, Fivetran, Glue.

## What “streaming” really means
Streaming ingestion processes events **continuously** (seconds to minutes). It’s ideal when:
- you need near real-time dashboards/alerts
- events arrive as a log (Kafka, Kinesis, Event Hubs)
- you want incremental processing with low latency

**Common streaming tools**: Kafka, Spark Structured Streaming, Flink, Kinesis, Event Hubs.

## Batch vs Streaming — quick comparison
- **Latency**: Batch (higher) vs Streaming (lower)
- **Cost**: Batch can be cheaper and easier to control
- **Complexity**: Streaming needs offsets, replay, ordering, backpressure
- **Correctness**: Streaming needs clear handling for duplicates and late data

## Practical decision rule
If your business question is “**what happened today**” → batch is fine.  
If your business question is “**what is happening now**” → streaming is worth it.
