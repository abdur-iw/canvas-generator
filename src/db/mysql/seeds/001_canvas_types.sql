INSERT INTO canvas (id, name)
VALUES
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Lean Canvas'),
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a02', 'Business Model Canvas'),
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a03', 'OSEC Canvas')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  deleted = FALSE
