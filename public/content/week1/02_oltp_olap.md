
# OLTP vs OLAP Systems

Understanding **OLTP vs OLAP** is the first step to designing correct pipelines.

![OLTP vs OLAP](/assets/oltp-vs-olap.webp)

## OLTP (Online Transaction Processing)
Optimized for *transactions*.

- Many small reads/writes (insert/update/delete)
- Index-heavy, normalized schemas
- Strong consistency and concurrency controls
- Examples: order system, payments, inventory, CRM

**Goal:** fast, correct operations.

## OLAP (Online Analytical Processing)
Optimized for *analysis*.

- Large scans and aggregations
- Denormalized or dimensional models
- Columnar storage and compression are common
- Examples: data warehouses, BI analytics

**Goal:** answer business questions quickly.

---

## Why you separate them (real-world)
Running analytics on OLTP causes:

- slow app performance (contention + locks)
- unpredictable query latency
- inconsistent metrics (multiple teams query differently)

So we copy data from OLTP → OLAP and create a governed analytics layer.

