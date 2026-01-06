# Hands-on Practicals

This week is about building **reusable transformations**, **feature pipelines**, and **tuning slow queries**.

## Lab 1 — Build reusable transformation logic

**Goal:** create a repeatable Silver → Gold transformation with consistent naming and validation.

Checklist:
- Pick one dataset (e.g., orders/customers)
- Create a clean Silver table (type cleanup, NULL handling)
- Create a Gold table (metrics / dims)
- Add a basic data quality check (row counts, NULL checks)

## Lab 2 — Feature engineering pipeline

**Goal:** produce a stable feature table for ML.

Steps:
1. Create a `FEATURES_CUSTOMER_DAILY` table
2. Add rolling aggregates (7d/30d)
3. Add simple categorical encodings (segment / tier)
4. Add a refresh schedule (Task) or orchestration job

## Lab 3 — Tune slow queries

**Goal:** identify bottlenecks and fix them.

Try this workflow:
- Use **Query Profile** → find the biggest operator (scan, join, shuffle)
- Reduce scanned data (prune columns, filter early)
- Prefer incremental patterns (Streams/Tasks or `MERGE`)
- Consider clustering if filters are stable and selective
- Validate improvements using query history (before/after time + bytes scanned)

## Deliverables

By the end of Week 4 you should have:
- 1 reusable transformation module (SQL or Snowpark)
- 1 feature table with clear definitions
- 1 example of a query you optimized and how
