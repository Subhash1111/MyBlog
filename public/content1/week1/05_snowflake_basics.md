
# Snowflake Focus (Week 1)

Snowflake is designed for analytics and AI workloads with strong governance.

![Snowflake supports semi-structured data](/assets/snowflake-semistructured.png)

## Snowflake AI Data Cloud overview
Snowflake provides:
- a single platform for **data storage, compute, sharing**
- strong **security and governance**
- support for **structured + semi-structured** formats

## Databases, schemas, tables
A simple hierarchy:

- **Database** → top-level container
- **Schema** → logical grouping
- **Table/View** → objects that hold/query data

Example:
```sql
CREATE DATABASE DE_COURSE;
CREATE SCHEMA DE_COURSE.RAW;
CREATE SCHEMA DE_COURSE.CURATED;
```

## Virtual Warehouses (compute vs storage)
- Storage is independent (cloud object storage)
- Warehouses provide compute for queries
- You can have different warehouses for different workloads:
  - BI (small/medium)
  - Data transforms (medium/large)
  - Data science exploration (small/medium)

Cost tip: enable **auto-suspend** and choose the smallest warehouse that meets SLA.

