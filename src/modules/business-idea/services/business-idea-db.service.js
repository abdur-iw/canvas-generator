import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { BUSINESS_IDEA_LOOKUP_ATTRIBUTES } from "../constants/business-idea.constants.js";
import { BUSINESS_IDEA_QUERY } from "../queries/business-idea.query.js";

export class BusinessIdeaDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  createBusinessIdea = async ({ id, userId, canvasTypeId, originalIdea }) => {
    await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.create,
      parameters: [id, userId, canvasTypeId, originalIdea, userId, userId],
    });
  };

  updateAiEnhancedIdea = async ({
    businessIdeaId,
    aiEnhancedIdea,
    generationStatus,
    updatedBy,
  }) => {
    await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.updateAiEnhancedIdea,
      parameters: [aiEnhancedIdea, generationStatus, updatedBy, businessIdeaId],
    });
  };

  markEnhancementFailed = async ({
    businessIdeaId,
    generationStatus,
    updatedBy,
  }) => {
    await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.markEnhancementFailed,
      parameters: [generationStatus, updatedBy, businessIdeaId],
    });
  };

  updateSelection = async ({
    businessIdeaId,
    selectedIdea,
    selectionType,
    updatedBy,
  }) => {
    await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.updateSelection,
      parameters: [selectedIdea, selectionType, updatedBy, businessIdeaId],
    });
  };

  findBusinessIdeasByAttribute = async ({
    attribute,
    value,
    pagination = null,
  }) => {
    const parameters = [value];

    if (pagination) {
      parameters.push(String(pagination.limit), String(pagination.offset));
    }

    const [rows] = await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.findByAttribute({
        attribute,
        paginated: Boolean(pagination),
      }),
      parameters,
    });

    return rows;
  };

  countBusinessIdeasByAttribute = async ({ attribute, value }) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: BUSINESS_IDEA_QUERY.countByAttribute(attribute),
      parameters: [value],
    });

    return rows[0].total;
  };

  findBusinessIdeaById = async (businessIdeaId) => {
    const rows = await this.findBusinessIdeasByAttribute({
      attribute: BUSINESS_IDEA_LOOKUP_ATTRIBUTES.ID,
      value: businessIdeaId,
    });

    return rows[0] ?? null;
  };
}
