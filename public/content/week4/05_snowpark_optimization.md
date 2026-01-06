# Snowpark + Query Optimization

![Snowpark and query optimization](/assets/week4_snowpark_query_optimization.png)

This section covers how to keep pipelines fast and cost-effective.

## Snowpark (Python) in transformation pipelines

Use Snowpark when:
- You need Python libraries or complex feature logic
- You want reusable modules shared across projects
- You are building feature tables for ML

**Good practice**
- Keep data heavy-lifting in Snowflake (pushdown)
- Prefer vectorized operations (avoid Python row-by-row loops)
- Materialize intermediate results intentionally (tables/views)

## Query optimization: the Snowflake playbook

### 1) Clustering
Use clustering for large tables with frequent selective filters.
- Cluster keys should align with the most common filter predicates
- Re-clustering costs money → justify it with workload patterns

**Rule of thumb:** If queries repeatedly scan large partitions due to poor pruning, consider clustering.

### 2) Search Optimization
Use Search Optimization for highly selective point-lookups on very large tables (e.g., `WHERE id = ...`).
- Great when clustering alone isn’t enough
- Designed for fast lookups without full scans

### 3) Result Caching
Snowflake caches results when:
- The exact query text repeats
- Underlying data hasn’t changed

**Tip:** Stable semantic layers (views) and consistent BI queries benefit massively.

## Practical tuning checklist

- Start with `EXPLAIN` / query profile and identify the biggest bottleneck
- Reduce scanned bytes (pruning, predicate pushdown, avoid `SELECT *`)
- Prefer set-based SQL transformations
- Use the right warehouse size (don’t “oversize” to hide design issues)
