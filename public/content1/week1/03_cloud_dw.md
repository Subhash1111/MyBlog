
# Cloud Data Warehousing Concepts

A **cloud data warehouse** is designed for analytics at scale.
The important idea is: *data lives centrally*, and compute can scale independently.

![Warehouse architecture](/assets/dw-architecture.jpg)

## What makes cloud warehouses different
- **Elastic compute:** scale up/down for heavy queries
- **Separation of storage and compute:** storage is durable, compute is on-demand
- **Built-in governance:** encryption, RBAC, auditing
- **Support for semi-structured:** JSON, Parquet, Avro

## A typical modern flow
1. Land data (batch/stream) into a **raw** layer
2. Transform into **curated** models
3. Serve to BI/AI via **analytics** models
4. Monitor quality, freshness, and cost

