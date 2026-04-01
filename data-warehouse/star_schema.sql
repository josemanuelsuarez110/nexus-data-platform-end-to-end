-- 🌟 NEXUS DATA PLATFORM: DATA WAREHOUSE STAR SCHEMA
-- Compatible with Snowflake / Google BigQuery / AWS Redshift

-- ==========================================
-- 1. DIMENSION TABLES (SCD Type 2)
-- ==========================================
CREATE TABLE dim_users (
    user_sk INT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    first_name VARCHAR(50),
    email VARCHAR(100),
    signup_date DATE,
    country VARCHAR(3),
    is_active BOOLEAN,
    valid_from TIMESTAMP,
    valid_to TIMESTAMP
);

CREATE TABLE dim_products (
    product_sk INT PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    brand VARCHAR(50),
    unit_cost DECIMAL(10,2),
    list_price DECIMAL(10,2)
);

CREATE TABLE dim_time (
    date_id INT PRIMARY KEY,
    full_date DATE,
    day_of_week INT,
    day_name VARCHAR(10),
    is_weekend BOOLEAN,
    month INT,
    quarter INT,
    year INT
);

-- ==========================================
-- 2. FACT TABLES (Clustered & Partitioned)
-- ==========================================

-- Partitioned by sale_date for massive Parallel Processing (MPP) Engine pruning
CREATE TABLE fact_sales (
    sale_id VARCHAR(100) PRIMARY KEY,
    user_sk INT,
    product_sk INT,
    date_id INT,
    quantity INT,
    discount_applied DECIMAL(5,2),
    gross_revenue DECIMAL(12,2),
    net_revenue DECIMAL(12,2),
    -- Foreign Keys for dimensional slicing
    CONSTRAINT fk_user FOREIGN KEY (user_sk) REFERENCES dim_users(user_sk),
    CONSTRAINT fk_product FOREIGN KEY (product_sk) REFERENCES dim_products(product_sk),
    CONSTRAINT fk_date FOREIGN KEY (date_id) REFERENCES dim_time(date_id)
);

-- Note: BigQuery Syntax for partitioning:
-- PARTITION BY date_id
-- CLUSTER BY user_sk, product_sk;
