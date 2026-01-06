# Snowpark + Query Optimization

![Snowpark and query optimization](/assets/week4_snowpark_query_optimization.png)

This section combines two practical skills:
- writing transformation logic with **Snowpark (Python)**
- tuning slow queries in **Snowflake**

## Snowpark (Python) basics

Snowpark is useful when you want:
- Pythonic transformation pipelines
- shared feature functions across models
- unit-testing logic outside SQL

**Tip:** keep data movement minimal—push work to Snowflake.

## Query optimization toolkit

### 1) Clustering
Use clustering for large tables when queries frequently filter on the same fields.

- best for: large fact tables
- watch out: over-clustering can add maintenance cost

### 2) Search Optimization
Use search optimization for point lookups / selective filters (especially on large tables).

### 3) Result caching
Snowflake can reuse cached results when:
- underlying data hasn’t changed
- the exact query text matches (including whitespace/params in some cases)

## Practical tuning checklist

- start with `EXPLAIN`
- reduce scanned bytes (filter early, prune columns)
- avoid exploding joins
- aggregate late when it helps
