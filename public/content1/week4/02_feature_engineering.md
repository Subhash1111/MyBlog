# Feature Engineering for Analytics & ML

![Feature engineering](/assets/week4_feature_engineering.png)

Feature engineering is about turning raw fields into **signals** that improve analytics and predictive models.

## Analytics vs ML features

- **Analytics features:** derived columns for BI (e.g., revenue per customer, rolling 7-day sales)
- **ML features:** model‑ready signals (e.g., lag features, session statistics, frequency/recency)

## Common feature patterns

### 1) Time-based features
- `day_of_week`, `month`, `is_weekend`
- Rolling windows: `sum_7d`, `avg_30d`

### 2) Behavioral features
- counts: `events_last_7d`
- recency: `days_since_last_purchase`
- frequency: `purchases_last_90d`

### 3) Categorical handling
- standardize categories (trim, case normalization)
- map to canonical values using a reference table

### 4) Slowly changing attributes
- keep a snapshot of “current” and “as-of” history
- store SCD2 for dimensions when history matters

## In Snowflake: where features live

- **Gold marts:** trusted business definitions
- **Feature tables:** stable, versioned tables specifically for model training/inference

**Good practice:** use a **feature registry table** to document:
- feature name + description
- owner
- source tables
- refresh cadence
- validation checks

## Mini example (SQL)

```sql
-- Example: rolling 7-day order count per customer
select
  customer_id,
  order_date,
  count(*) over (
    partition by customer_id
    order by order_date
    rows between 6 preceding and current row
  ) as orders_7d
from orders;
```
