# Transformation Strategies (SQL vs Code)

![SQL vs Code transformations](/assets/week4_transformations.png)

This section helps you decide **where** to implement transformation logic.

## SQL-first (recommended default)

Use SQL-first when you can express logic cleanly with:
- Joins, filters, aggregations
- Window functions
- `MERGE` / incremental patterns
- Reusable views or dbt-style models

**Why it works well in Snowflake**
- Declarative logic → Snowflake can optimize execution plans
- Easier code review and governance (RBAC + object-level lineage)
- Highly portable across teams

## Code-first (Snowpark / Python)

Use code-first when you need:
- Complex parsing/cleansing that’s painful in pure SQL
- Heavy feature engineering with reusable Python functions
- Integration with Python libs (e.g., text processing, statistics)
- One place to share logic across pipelines/services

**Tradeoffs**
- More moving parts to deploy/test
- Needs strong versioning, packaging, and CI

## Practical decision checklist

Pick **SQL** if 2+ of these are true:
- The logic is mostly relational (joins/aggregates)
- The output is a table/view for BI
- You want maximum performance with least complexity

Pick **Snowpark/Python** if 2+ of these are true:
- You need reusable feature functions
- Non-tabular transformations are dominant (text/arrays/custom rules)
- You need Python libraries or ML-friendly outputs

## What good looks like (pattern)

- **Bronze → Silver:** light standardization, schema alignment, basic quality checks
- **Silver → Gold:** business logic, SCD handling, metrics, reusable mart models
- **Gold → Features:** stable feature tables with consistent definitions + monitoring
