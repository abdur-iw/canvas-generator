CREATE TABLE IF NOT EXISTS categories (
  id CHAR(36) NOT NULL,
  code VARCHAR(100) NOT NULL,
  canvas_id CHAR(36) NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_by CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  UNIQUE KEY categories_code_unique (code),
  KEY categories_canvas_id_index (canvas_id),
  CONSTRAINT categories_canvas_id_foreign
    FOREIGN KEY (canvas_id) REFERENCES canvas (id),
  CONSTRAINT categories_created_by_foreign
    FOREIGN KEY (created_by) REFERENCES users (id),
  CONSTRAINT categories_updated_by_foreign
    FOREIGN KEY (updated_by) REFERENCES users (id)
);
