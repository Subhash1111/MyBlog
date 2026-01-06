# Snowflake Scripting & UDFs

![Snowflake scripting and UDFs](/assets/week4_snowflake_scripting_udfs.png)

Snowflake gives you two powerful tools for reusable logic:

- **Snowflake Scripting:** procedural SQL (variables, loops, conditionals) for orchestration-style logic inside Snowflake.
- **UDFs (User-Defined Functions):** reusable functions for row-level transformations (SQL UDF, JavaScript UDF, and more).

## Snowflake Scripting: where it fits

Use it when you need:
- Complex control flow (`IF`, `FOR`, `WHILE`)
- Multi-step operations packaged as a single script
- Better error handling than plain SQL scripts

**Example (conceptual):**
- Validate inputs
- Create transient staging tables
- Run `MERGE` into targets
- Log row counts + status

## UDFs: where they fit

Use UDFs when:
- The same transformation repeats in many queries
- You want consistent rules (e.g., normalize phone numbers, bucketize values)

### SQL UDF example (simple bucketing)
```sql
create or replace function bucket_amount(x number)
returns string
as
$$
  case
    when x is null then 'unknown'
    when x < 100 then 'small'
    when x < 1000 then 'medium'
    else 'large'
  end
$$;
```

## Best practices

- Keep UDF logic small and deterministic when possible
- Version control scripts just like application code
- Log inputs/outputs for repeatability (especially for regulated data)
- Prefer SQL UDFs first; use JS UDFs only when needed
