ALTER TABLE categories
  ADD UNIQUE KEY categories_canvas_name_unique (canvas_id, name);
