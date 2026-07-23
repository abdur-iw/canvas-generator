CREATE TABLE IF NOT EXISTS business_ideas (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  canvas_id CHAR(36) NOT NULL,
  original_idea TEXT NOT NULL,
  ai_enhanced_idea TEXT NULL,
  selected_idea TEXT NULL,
  selection_type VARCHAR(30) NULL,
  generation_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
  created_by CHAR(36) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_by CHAR(36) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (id),
  KEY business_ideas_user_id_index (user_id),
  KEY business_ideas_canvas_id_index (canvas_id),
  CONSTRAINT business_ideas_user_id_foreign
    FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT business_ideas_canvas_id_foreign
    FOREIGN KEY (canvas_id) REFERENCES canvas (id),
  CONSTRAINT business_ideas_created_by_foreign
    FOREIGN KEY (created_by) REFERENCES users (id),
  CONSTRAINT business_ideas_updated_by_foreign
    FOREIGN KEY (updated_by) REFERENCES users (id)
);
