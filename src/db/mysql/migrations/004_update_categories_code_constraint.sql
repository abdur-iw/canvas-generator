ALTER TABLE categories
  DROP INDEX categories_code_unique,
  ADD UNIQUE KEY categories_canvas_code_unique (canvas_id, code);
