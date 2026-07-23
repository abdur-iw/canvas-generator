INSERT INTO categories (id, code, canvas_id, name, created_by, updated_by)
VALUES
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'PROBLEM', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Problem', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a02', 'SOLUTION', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Solution', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a03', 'VALUE_PROPOSITION', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Value Proposition', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a04', 'UNFAIR_ADVANTAGE', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Unfair Advantage', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a05', 'CUSTOMER_SEGMENTS', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Customer Segments', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a06', 'EXISTING_ALTERNATIVES', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Existing Alternatives', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a07', 'KEY_METRICS', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Key Metrics', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a08', 'HIGH_LEVEL_CONCEPT', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'High-Level Concept', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a09', 'CHANNELS', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Channels', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a10', 'EARLY_ADOPTERS', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Early Adopters', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a11', 'COST_STRUCTURE', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Cost Structure', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('8f7998db-30a9-4aa3-8f25-6ec3ad910a12', 'REVENUE_STREAMS', '6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Revenue Streams', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d')
ON DUPLICATE KEY UPDATE
  canvas_id = VALUES(canvas_id),
  name = VALUES(name),
  updated_by = VALUES(updated_by),
  deleted = FALSE;
