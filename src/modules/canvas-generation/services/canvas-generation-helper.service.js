export class CanvasGenerationHelperService {
  toCanvasGenerationDetail = (canvasGeneration) => ({
    id: canvasGeneration.id,
    businessIdeaId: canvasGeneration.business_idea_id,
    canvasTypeId: canvasGeneration.canvas_id,
    canvasTypeName: canvasGeneration.canvas_type_name,
    sourceIdea: canvasGeneration.source_idea,
    createdAt: canvasGeneration.created_at,
    updatedAt: canvasGeneration.updated_at,
  });

  toEntriesByCategory = ({ canvasGenerationId, entries }) => {
    const categories = new Map();

    entries.forEach((entry) => {
      if (!categories.has(entry.category_id)) {
        categories.set(entry.category_id, {
          id: entry.category_id,
          code: entry.category_code,
          name: entry.category_name,
          entries: [],
        });
      }

      categories.get(entry.category_id).entries.push({
        id: entry.id,
        entry: entry.entry,
        state: entry.state,
        entryInsertionType: entry.entry_insertion_type,
        draft: Boolean(entry.draft),
        sortOrder: entry.sort_order,
        version: entry.version,
        createdAt: entry.created_at,
        updatedAt: entry.updated_at,
      });
    });

    return {
      canvasGenerationId,
      categories: [...categories.values()],
    };
  };
}
