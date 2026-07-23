export class BusinessIdeaHelperService {
  toBusinessIdeaSummary = (businessIdea) => ({
    id: businessIdea.id,
    canvasTypeId: businessIdea.canvas_id,
    originalIdea: businessIdea.original_idea,
    aiEnhancedIdea: businessIdea.ai_enhanced_idea,
    generationStatus: businessIdea.generation_status,
    createdAt: businessIdea.created_at,
  });

  toBusinessIdeaDetail = (businessIdea) => ({
    ...this.toBusinessIdeaSummary(businessIdea),
    canvasTypeName: businessIdea.canvas_type_name,
    updatedAt: businessIdea.updated_at,
  });

  toEnhancedBusinessIdea = (businessIdea) => ({
    id: businessIdea.id,
    originalIdea: businessIdea.originalIdea,
    aiEnhancedIdea: businessIdea.aiEnhancedIdea,
    generationStatus: businessIdea.generationStatus,
  });
}
