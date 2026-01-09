# Snowflake Scripting & UDFs

![Snowflake scripting and UDFs](/assets/week4_snowflake_scripting_udfs.png)

Snowflake Scripting and UDFs help you build **reusable, testable** transformation logic.

## Snowflake Scripting

Use Snowflake Scripting when you need:
- control flow (`IF`, `FOR`, `WHILE`)
- multi-step procedures
- consistent transformation pipelines

**Where it fits:** orchestration inside Snowflake (often paired with Tasks).

## UDFs (User Defined Functions)

Use UDFs when:
- you want reusable transformation logic
- you need consistent parsing/standardization rules

### Example: simple SQL UDF

```sql
create or replace function normalize_phone(p string)
returns string
as
$$
  regexp_replace(trim(p), '[^0-9]', '')
$$;
```

## Guidance

- Keep UDFs small, single-purpose, and well documented
- Prefer SQL UDFs for performance and transparency
- Use JavaScript/Python UDFs only when SQL becomes too complex
