# 🪐 Nexus Data Platform (End-To-End)

Welcome to the **Nexus Data Platform**, a complete, production-ready ecosystem that handles the entire Data Life Cycle: from High-Throughput Real-Time Ingestion to Data Lake scaling, Dimensional Warehousing, Orchestration, and advanced SQL Optimization.

## 🏗️ Master Architecture

The platform implements a pure **Medallion Architecture**, orchestrated continuously via Airflow, streaming via Kafka+Spark, and served on an optimized Snowflake/BigQuery schema.

1. **Ingestion Layer:** Kafka Streaming (`10k msgs/sec`) & Batch APIs.
2. **Data Lake (S3/ADLS):** 
   - `Bronze`: Raw untyped JSON data.
   - `Silver`: Cleansed, deduplicated, partitioned Parquet.
   - `Gold`: Business-level Aggregates.
3. **Processing Layer:** Apache Spark Structured Streaming & Batch processing.
4. **Data Warehouse:** Star-Schema Dimensional models.
5. **Orchestration:** Apache Airflow (`nexus_master_dag.py`).
6. **Reporting:** Next.js + Tailwind Dashboard.

## 📂 Project Structure

```text
/data-platform-end-to-end
│── architecture/         # System design diagrams and specs
│── airflow/              # Orchestration DAGs
│── data-lake/            # Medallion ETL & S3/ADLS mocks
│── data-warehouse/       # Star Schema DDLs & DMLs
│── sql-optimization/     # B-Tree indexing & Query Tuning
│── streaming/            # Kafka Producers & Spark Streaming
│── frontend/             # Next.js Command Center Vercel App
```

## 🚀 How to Run

1. **Start the simulated streams:**
   ```bash
   python streaming/kafka_producer.py
   python streaming/spark_processor.py
   ```
2. **Trigger the Medallion Pipeline:**
   ```bash
   python data-lake/bronze_silver_gold_etl.py
   ```
3. **Launch the Dashboard:**
   ```bash
   cd frontend
   npm run dev
   ```

*Built for FAANG-level engineering portfolios.*
