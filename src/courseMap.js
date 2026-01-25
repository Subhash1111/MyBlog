
export const courseMap = {
  week1: {
    label: "Week 1 – Foundations & SQL",
    sections: [
      { file: "00_course_overview.md", label: "Course Overview" },
      { file: "01_sql_fundementals.md", label: "SQL Database & Fundamentals" },
      { file: "02_star_snowflake.md", label: "Schema Types" },
      { file: "03_dimensions_facts.md", label: "Dimensions vs Facts" },
      { file: "04_etl_vs_elt.md", label: "ETL vs ELT" },
      { file: "05_snowflake_fundamentals.md", label: "Snowflake Fundementals" },
      { file: "06_hands_on.md", label: "Hands-on Practicals" }
    ]
  },
  week2: {
    label: "Week 2 – Data Modeling & Semi-Structured Data",
    sections: [
      { file: "01_overview.md", label: "Overview" },
      { file: "02_structured_vs_semi.md", label: "Structured vs Semi-Structured" },
      { file: "03_variant_flatten.md", label: "VARIANT & Flatten JSON" },
      { file: "04_micro_partitions_timetravel.md", label: "Micro-partitions & Time Travel" },
      { file: "05_hands_on.md", label: "Hands-on Labs" }
    ]
  },
  week3: {
    label: "Week 3 – Ingestion & Orchestration (Snowflake)",
    sections: [
      { file: "01_batch_vs_streaming.md", label: "Batch vs Streaming Ingestion" },
      { file: "02_ingestion_patterns.md", label: "Data Ingestion Patterns" },
      { file: "03_pipeline_design.md", label: "Pipeline Design Principles" },
      { file: "04_snowpipe.md", label: "Snowpipe (Auto‑ingest)" },
      { file: "05_streams_tasks_stages_connectors.md", label: "Streams, Tasks, Stages & Connectors" },
      { file: "06_hands_on.md", label: "Hands‑on Practicals" }
    ]
  },
  week4: {
    label: "Week 4 – Transformations & Optimization (Snowflake)",
    sections: [
      { file: "01_transformation_strategies.md", label: "Transformation Strategies (SQL vs Code)" },
      { file: "02_feature_engineering.md", label: "Feature Engineering for Analytics & ML" },
      { file: "03_analytical_transformations.md", label: "Analytical Transformations" },
      { file: "04_snowflake_scripting_udfs.md", label: "Snowflake Scripting & UDFs" },
      { file: "05_snowpark_query_optimization.md", label: "Snowpark + Query Optimization" },
      { file: "06_hands_on.md", label: "Hands‑on Practicals" }
    ]
  },
  week5: {
  label: "Week 5 – Governance, Quality & Cost Control",
  sections: [
    { file: "01_data_quality_frameworks.md", label: "Data Quality Frameworks" },
    { file: "02_data_governance_access.md", label: "Data Governance & Access Control" },
    { file: "03_observability_ops.md", label: "Observability & Operational Excellence" },
    { file: "04_cost_governance.md", label: "Cost Governance" },
    { file: "05_snowflake_security_features.md", label: "Snowflake Security & Sharing" },
    { file: "06_hands_on.md", label: "Hands-on Practicals" }
  ]
  },
  bonus: {
    label: "Bonus Session – dbt & Cortex AI",
    sections: [
      { file: "01_intro_to_dbt.md", label: "Intro to dbt (Data Build Tool)" },
      { file: "02_intro_to_cortex_ai.md", label: "Intro to Cortex AI" },
      { file: "03_hands_on.md", label: "Hands-on Practicals" }
    ]
  }
};
