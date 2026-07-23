INSERT INTO canvas (id, name, created_by, updated_by)
VALUES
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a01', 'Lean Canvas', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a02', 'Business Model Canvas', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d'),
  ('6f7998db-30a9-4aa3-8f25-6ec3ad910a03', 'OSEC Canvas', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d', '3e9ed476-43a6-4f21-9cf9-f782a2563d1d')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  updated_by = VALUES(updated_by),
  deleted = FALSE;
