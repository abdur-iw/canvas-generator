import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { getPagination } from "../../utils/pagination.util.js";
import { generate } from "../../utils/uuid.util.js";
import { CanvasService } from "../canvas/canvas.service.js";
import {
  BUSINESS_IDEA_GENERATION_STATUS,
  BUSINESS_IDEA_LOOKUP_ATTRIBUTES,
  BUSINESS_IDEA_SELECTION_TYPE,
} from "./constants/business-idea.constants.js";
import { BusinessIdeaDbService } from "./services/business-idea-db.service.js";
import { BusinessIdeaHelperService } from "./services/business-idea-helper.service.js";
import { BusinessIdeaAiService } from "./services/business-idea-ai.service.js";

const inFlightEnhancements = new Set();

export class BusinessIdeaService {
  constructor() {
    this.businessIdeaDbService = new BusinessIdeaDbService();
    this.businessIdeaHelperService = new BusinessIdeaHelperService();
    this.businessIdeaAiService = new BusinessIdeaAiService();
    this.canvasService = new CanvasService();
  }

  createBusinessIdea = async ({ userId, canvasTypeId, originalIdea }) => {
    const canvasType =
      await this.canvasService.findCanvasTypeById(canvasTypeId);

    if (!canvasType) {
      throw new AppError("Canvas type was not found", {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        code: ERROR_CODE.CANVAS_TYPE_NOT_FOUND,
      });
    }

    const id = generate();
    await this.businessIdeaDbService.createBusinessIdea({
      id,
      userId,
      canvasTypeId,
      originalIdea,
    });

    return {
      id,
      canvasTypeId,
      originalIdea,
      aiEnhancedIdea: null,
      generationStatus: BUSINESS_IDEA_GENERATION_STATUS.PENDING,
      createdAt: new Date(),
    };
  };

  findBusinessIdeasByUserId = async ({ userId, query }) => {
    const pagination = getPagination(query);
    const [businessIdeas, total] = await Promise.all([
      this.businessIdeaDbService.findBusinessIdeasByAttribute({
        attribute: BUSINESS_IDEA_LOOKUP_ATTRIBUTES.USER_ID,
        value: userId,
        pagination,
      }),
      this.businessIdeaDbService.countBusinessIdeasByAttribute({
        attribute: BUSINESS_IDEA_LOOKUP_ATTRIBUTES.USER_ID,
        value: userId,
      }),
    ]);

    return {
      items: businessIdeas.map(
        this.businessIdeaHelperService.toBusinessIdeaSummary,
      ),
      page: pagination.page,
      limit: pagination.limit,
      total,
    };
  };

  findBusinessIdeaById = async (businessIdeaId) =>
    this.businessIdeaDbService.findBusinessIdeaById(businessIdeaId);

  getBusinessIdeaDetail = (businessIdea) =>
    this.businessIdeaHelperService.toBusinessIdeaDetail(businessIdea);

  selectBusinessIdeaVersion = async ({
    businessIdea,
    selectionType,
    userId,
  }) => {
    const selectedIdea =
      selectionType === BUSINESS_IDEA_SELECTION_TYPE.ORIGINAL
        ? businessIdea.original_idea
        : businessIdea.ai_enhanced_idea;

    if (!selectedIdea) {
      throw new AppError("An AI-enhanced idea is not available for selection", {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        code: ERROR_CODE.AI_ENHANCED_IDEA_NOT_AVAILABLE,
      });
    }

    await this.businessIdeaDbService.updateSelection({
      businessIdeaId: businessIdea.id,
      selectedIdea,
      selectionType,
      updatedBy: userId,
    });

    return this.businessIdeaHelperService.toSelectedBusinessIdea({
      id: businessIdea.id,
      selectedIdea,
      selectionType,
    });
  };

  enhanceBusinessIdea = async ({ businessIdea, userId, correlationId }) => {
    if (inFlightEnhancements.has(businessIdea.id)) {
      throw new AppError("An enhancement is already in progress", {
        statusCode: HTTP_STATUS.CONFLICT,
        code: ERROR_CODE.ENHANCEMENT_IN_PROGRESS,
      });
    }

    inFlightEnhancements.add(businessIdea.id);

    try {
      const aiEnhancedIdea = await this.businessIdeaAiService.enhanceIdea({
        originalIdea: businessIdea.original_idea,
        userId,
        businessIdeaId: businessIdea.id,
        correlationId,
      });
      await this.businessIdeaDbService.updateAiEnhancedIdea({
        businessIdeaId: businessIdea.id,
        aiEnhancedIdea,
        generationStatus: BUSINESS_IDEA_GENERATION_STATUS.COMPLETED,
        updatedBy: userId,
      });

      return this.businessIdeaHelperService.toEnhancedBusinessIdea({
        id: businessIdea.id,
        originalIdea: businessIdea.original_idea,
        aiEnhancedIdea,
        generationStatus: BUSINESS_IDEA_GENERATION_STATUS.COMPLETED,
      });
    } catch (error) {
      try {
        await this.businessIdeaDbService.markEnhancementFailed({
          businessIdeaId: businessIdea.id,
          generationStatus: BUSINESS_IDEA_GENERATION_STATUS.FAILED,
          updatedBy: userId,
        });
      } catch (statusError) {
        console.error({
          correlationId,
          userId,
          businessIdeaId: businessIdea.id,
          event: "business_idea_enhancement_failure_status_update_failed",
          error: statusError.message,
        });
      }

      throw error;
    } finally {
      inFlightEnhancements.delete(businessIdea.id);
    }
  };
}
