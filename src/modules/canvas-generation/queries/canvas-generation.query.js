const createEntries = (entryCount) => {
  if (!Number.isInteger(entryCount) || entryCount < 1) {
    throw new Error("Entry count must be a positive integer");
  }

  const entryPlaceholders = Array.from(
    { length: entryCount },
    () => "(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  ).join(", ");

  return `
    INSERT INTO entries (
      id,
      canvas_generation_id,
      category_id,
      entry,
      state,
      entry_insertion_type,
      draft,
      sort_order,
      version,
      created_by,
      updated_by
    )
    VALUES ${entryPlaceholders}
  `;
};

export const CANVAS_GENERATION_QUERY = Object.freeze({
  create: `
    INSERT INTO canvas_generations (
      id,
      business_idea_id,
      canvas_id,
      source_idea,
      created_by,
      updated_by
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  createEntries,
  findOwnedGenerationById: `
    SELECT
      canvas_generations.id,
      canvas_generations.business_idea_id,
      canvas_generations.canvas_id,
      canvas_generations.source_idea,
      canvas_generations.created_at,
      canvas_generations.updated_at,
      canvas.name AS canvas_type_name,
      business_ideas.user_id AS business_idea_user_id
    FROM canvas_generations
    INNER JOIN business_ideas
      ON business_ideas.id = canvas_generations.business_idea_id
    INNER JOIN canvas ON canvas.id = canvas_generations.canvas_id
    WHERE canvas_generations.id = ?
      AND canvas_generations.deleted = FALSE
      AND business_ideas.deleted = FALSE
      AND canvas.deleted = FALSE
    LIMIT 1
  `,
  findEntriesByGenerationId: `
    SELECT
      entries.id,
      entries.category_id,
      entries.entry,
      entries.state,
      entries.entry_insertion_type,
      entries.draft,
      entries.sort_order,
      entries.version,
      entries.created_at,
      entries.updated_at,
      categories.code AS category_code,
      categories.name AS category_name
    FROM entries
    INNER JOIN categories ON categories.id = entries.category_id
    WHERE entries.canvas_generation_id = ?
      AND entries.deleted = FALSE
      AND categories.deleted = FALSE
    ORDER BY categories.name ASC, entries.sort_order ASC
  `,
});
