import { executeInTransaction } from "../../db/mysql/mysql.transaction.js";
import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { generate } from "../../utils/uuid.util.js";
import { CategoryService } from "../canvas/category.service.js";
import {
  ENTRY_DEFAULTS,
  ENTRY_INSERTION_TYPE,
  ENTRY_STATE,
} from "./constants/canvas-generation.constants.js";
import { CanvasGenerationAiService } from "./services/canvas-generation-ai.service.js";
import { CanvasGenerationDbService } from "./services/canvas-generation-db.service.js";
import { CanvasGenerationHelperService } from "./services/canvas-generation-helper.service.js";
import { CanvasGenerationValidationService } from "./services/canvas-generation-validation.service.js";

export class CanvasGenerationService {
  constructor() {
    this.categoryService = new CategoryService();
    this.canvasGenerationAiService = new CanvasGenerationAiService();
    this.canvasGenerationDbService = new CanvasGenerationDbService();
    this.canvasGenerationHelperService = new CanvasGenerationHelperService();
    this.canvasGenerationValidationService =
      new CanvasGenerationValidationService();
  }

  generateCanvas = async ({ businessIdea, userId, correlationId }) => {
    if (!businessIdea.selected_idea) {
      throw new AppError("Select an idea version before generating a canvas", {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        code: ERROR_CODE.SELECTED_IDEA_REQUIRED,
      });
    }

    const categories = await this.categoryService.findCategoriesByCanvasTypeId(
      businessIdea.canvas_id,
    );
    const response = await this.canvasGenerationAiService.generateCanvas({
      selectedIdea: businessIdea.selected_idea,
      canvasType: businessIdea.canvas_type_name,
      categories,
      userId,
      businessIdeaId: businessIdea.id,
      correlationId,
    });
    const validatedEntries =
      this.canvasGenerationValidationService.validateResponse({
        content: response.content,
        categories,
      });
    const canvasGenerationId = generate();

    await executeInTransaction(async (connection) => {
      await this.canvasGenerationDbService.createCanvasGeneration({
        id: canvasGenerationId,
        businessIdeaId: businessIdea.id,
        canvasTypeId: businessIdea.canvas_id,
        sourceIdea: businessIdea.selected_idea,
        userId,
        connection,
      });

      const entries = validatedEntries.map(
        ({ categoryId, entry, sortOrder }) => ({
          id: generate(),
          canvasGenerationId,
          categoryId,
          entry,
          state: ENTRY_STATE.HYPOTHESIS,
          entryInsertionType: ENTRY_INSERTION_TYPE.AI,
          draft: ENTRY_DEFAULTS.DRAFT,
          sortOrder,
          version: ENTRY_DEFAULTS.VERSION,
          userId,
        }),
      );

      await this.canvasGenerationDbService.createEntries({
        entries,
        connection,
      });
    });

    return {
      id: canvasGenerationId,
      businessIdeaId: businessIdea.id,
      canvasTypeId: businessIdea.canvas_id,
      sourceIdea: businessIdea.selected_idea,
    };
  };

  getCanvasGeneration = async (canvasGenerationId) => {
    const canvasGeneration =
      await this.canvasGenerationDbService.findCanvasGenerationById(
        canvasGenerationId,
      );

    if (!canvasGeneration) {
      throw this.createCanvasGenerationNotFoundError();
    }

    return canvasGeneration;
  };

  getCanvasGenerationDetail = (canvasGeneration) =>
    this.canvasGenerationHelperService.toCanvasGenerationDetail(
      canvasGeneration,
    );

  getEntries = async (canvasGenerationId) => {
    const entries =
      await this.canvasGenerationDbService.findEntriesByGenerationId(
        canvasGenerationId,
      );

    return this.canvasGenerationHelperService.toEntriesByCategory({
      canvasGenerationId,
      entries,
    });
  };

  createCanvasGenerationNotFoundError = () =>
    new AppError("Canvas generation was not found", {
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODE.CANVAS_GENERATION_NOT_FOUND,
    });
}
