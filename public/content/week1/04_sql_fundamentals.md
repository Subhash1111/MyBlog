
# SQL Fundamentals (Joins, Aggregations, Subqueries, Windows, CTEs)

SQL is the language of analytics and transformation in warehouses.

## Joins (how data connects)
### INNER JOIN (only matching rows)
```sql
SELECT o.order_id, c.customer_name, o.amount
FROM orders o
JOIN customers c
  ON o.customer_id = c.customer_id;
```

### LEFT JOIN (keep all from left)
Use when you want “all customers even if no orders”.

```sql
SELECT c.customer_id, c.customer_name, o.order_id
FROM customers c
LEFT JOIN orders o
  ON c.customer_id = o.customer_id;
```

## Aggregations (grouping)
```sql
SELECT order_date, SUM(amount) AS revenue
FROM orders
GROUP BY order_date
ORDER BY order_date;
```

## Subqueries (when you need a step)
```sql
SELECT *
FROM orders
WHERE customer_id IN (
  SELECT customer_id
  FROM customers
  WHERE status = 'ACTIVE'
);
```

## Window functions (analytics without collapsing rows)
![Window functions cheat sheet](/assets/window-functions.png)

### Ranking
```sql
SELECT product_id, revenue,
       RANK() OVER (ORDER BY revenue DESC) AS revenue_rank
FROM product_sales;
```

### Running total
```sql
SELECT order_date,
       SUM(revenue) OVER (ORDER BY order_date) AS running_revenue
FROM daily_sales;
```

## CTEs (readable, maintainable SQL)
```sql
WITH daily AS (
  SELECT order_date, SUM(amount) AS revenue
  FROM orders
  GROUP BY order_date
),
flagged AS (
  SELECT *, CASE WHEN revenue > 10000 THEN 'HIGH' ELSE 'NORMAL' END AS bucket
  FROM daily
)
SELECT * FROM flagged
ORDER BY order_date;
```

## Performance basics (beginner-friendly)
- Filter early (reduce scanned data)
- Avoid SELECT * in large tables
- Prefer set-based logic over loops
- Use window functions instead of self-joins when appropriate

