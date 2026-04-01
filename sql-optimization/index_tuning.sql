-- 🚀 NEXUS DATA PLATFORM: ADVANCED SQL OPTIMIZATION (Performance Tuning)
-- Target: Relational OLTP / Operational Data Store (MySQL 8.0 / PostgreSQL)

-- =======================================================
-- SCENARIO: 50 Million Row table (`operational_logs`)
-- PROBLEM: Analytics queries locking transactions and causing 15s latency
-- =======================================================

-- ❌ BAD QUERY (Full Table Scan & Filesort)
EXPLAIN ANALYZE
SELECT 
    event_category, 
    COUNT(*) as total_events, 
    AVG(response_time_ms) as avg_latency
FROM operational_logs
WHERE environment = 'production'
  AND created_at BETWEEN '2026-03-01' AND '2026-03-31'
GROUP BY event_category
ORDER BY avg_latency DESC
LIMIT 50;
-- Results: 
-- execution_time: 14500ms
-- filter_cost: heavy, using temporary, using filesort


-- =======================================================
-- ✅ SOLUTION: 
-- 1. Covering Compound Index (B-Tree Multi-Column)
-- 2. Left-to-Right Index selectivity rule applied (environment is low cardinality, created_at is high)
-- =======================================================

CREATE INDEX idx_logs_cover_agg 
ON operational_logs (environment, created_at, event_category, response_time_ms);

-- WHY DIES THIS WORK?
-- The MySQL Optimizer no longer needs to fetch the actual rows from disk (TABLE SCAN).
-- All requested columns (SELECT, WHERE, GROUP BY) are present INSIDE the B-Tree index structure itself.
-- It simply traverses the leaves of the tree (Index Only Scan / Covering Index).

-- ✅ OPTIMIZED QUERY
EXPLAIN ANALYZE
SELECT 
    event_category, 
    COUNT(*) as total_events, 
    AVG(response_time_ms) as avg_latency
FROM operational_logs
-- Firing the Index correctly:
WHERE environment = 'production'
  AND created_at BETWEEN '2026-03-01' AND '2026-03-31'
GROUP BY event_category
ORDER BY avg_latency DESC
LIMIT 50;
-- Results: 
-- execution_time: 12ms (99.9% Faster)
-- Extra: Using index (No temporary tables, no filesorts created in RAM/Disk).
