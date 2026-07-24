CREATE TABLE IF NOT EXISTS canvas_generations (
  id CHAR(36) NOT NULL,
  business_idea_id CHAR(36) NOT NULL,
  canvas_id CHAR(36) NOT NULL,
  source_idea TEXT NOT NULL,
  created_by CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  KEY canvas_generations_business_idea_id_index (business_idea_id),
  KEY canvas_generations_canvas_id_index (canvas_id),
  CONSTRAINT canvas_generations_business_idea_id_foreign
    FOREIGN KEY (business_idea_id) REFERENCES business_ideas (id),
  CONSTRAINT canvas_generations_canvas_id_foreign
    FOREIGN KEY (canvas_id) REFERENCES canvas (id),
  CONSTRAINT canvas_generations_created_by_foreign
    FOREIGN KEY (created_by) REFERENCES users (id),
  CONSTRAINT canvas_generations_updated_by_foreign
    FOREIGN KEY (updated_by) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS entries (
  id CHAR(36) NOT NULL,
  canvas_generation_id CHAR(36) NOT NULL,
  category_id CHAR(36) NOT NULL,
  entry TEXT NOT NULL,
  state VARCHAR(30) NOT NULL,
  entry_insertion_type VARCHAR(30) NOT NULL,
  draft BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL,
  version INT NOT NULL DEFAULT 0,
  created_by CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  UNIQUE KEY entries_generation_category_sort_order_unique
    (canvas_generation_id, category_id, sort_order),
  KEY entries_category_id_index (category_id),
  CONSTRAINT entries_canvas_generation_id_foreign
    FOREIGN KEY (canvas_generation_id) REFERENCES canvas_generations (id),
  CONSTRAINT entries_category_id_foreign
    FOREIGN KEY (category_id) REFERENCES categories (id),
  CONSTRAINT entries_created_by_foreign
    FOREIGN KEY (created_by) REFERENCES users (id),
  CONSTRAINT entries_updated_by_foreign
    FOREIGN KEY (updated_by) REFERENCES users (id)
);
