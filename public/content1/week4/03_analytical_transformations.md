# Analytical Transformations

![Analytical transformations](/assets/week4_analytical_transformations.png)

Analytical transformations create **business-ready** datasets: marts, KPIs, and time-series measures.

## Core patterns

### 1) Standard metric tables (Gold layer)
Build a single source of truth for metrics like:
- Revenue, margin, refunds
- Active users (DAU/WAU/MAU)
- Conversion/retention

### 2) Time-series (rolling + period-over-period)
Common patterns:
- Rolling 7/30 day sums or averages
- Week-over-week / month-over-month comparisons
- Seasonality-friendly aggregates

Example: rolling average
```sql
select
  date,
  avg(value) over (
    order by date
    rows between 6 preceding and current row
  ) as avg_7d
from daily_kpi;
```

### 3) Cohorts & retention
A simple retention dataset typically needs:
- `cohort_month`
- `activity_month`
- `months_since_signup`
- active user counts

### 4) Slowly Changing Dimensions (SCD)
For key dimensions (customer, product, org structure), implement:
- SCD Type 2 with `effective_from`, `effective_to`, `is_current`
- Surrogate keys for stable joins

## Validation rules to add (must-have)
- No duplicate business keys (where not expected)
- No negative measures (where not expected)
- Expected row counts within bounds
- Null checks on join keys

## Output expectations
A good analytical dataset should be:
- **Well-named** and documented
- **Stable grain** (you know what a row means)
- **Incremental-friendly** (can be refreshed without full rebuild)
