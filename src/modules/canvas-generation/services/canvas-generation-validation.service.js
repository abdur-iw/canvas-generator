import { ERROR_CODE } from "../../../constants/error.constants.js";
import { HTTP_STATUS } from "../../../constants/http-status.constants.js";
import { AppError } from "../../../utils/app-error.util.js";
import {
  CANVAS_GENERATION_ENTRY_POLICY,
  CANVAS_GENERATION_TEXT_PATTERN,
} from "../constants/canvas-generation.constants.js";

export class CanvasGenerationValidationService {
  validateResponse = ({ content, categories }) => {
    const response = this.parseResponse(content);
    const categoryNames = categories.map(({ name }) => name);
    const expectedKeys = new Set(["description", ...categoryNames]);
    const responseKeys = Object.keys(response);

    if (
      responseKeys.length !== expectedKeys.size ||
      responseKeys.some((key) => !expectedKeys.has(key))
    ) {
      throw this.createInvalidResponseError();
    }

    this.validateDescription(response.description);

    const categoriesByName = new Map(
      categories.map((category) => [category.name, category]),
    );

    return categoryNames.flatMap((categoryName) => {
      const hypotheses = response[categoryName];

      if (!Array.isArray(hypotheses) || hypotheses.length === 0) {
        throw this.createInvalidResponseError();
      }

      const uniqueHypotheses = new Set();

      return hypotheses.map((hypothesis, index) => {
        this.validateHypothesis(hypothesis, uniqueHypotheses);

        return {
          categoryId: categoriesByName.get(categoryName).id,
          entry: hypothesis.trim(),
          sortOrder: index,
        };
      });
    });
  };

  parseResponse = (content) => {
    if (typeof content !== "string") {
      throw this.createInvalidResponseError();
    }

    try {
      const response = JSON.parse(content);

      if (
        !response ||
        Array.isArray(response) ||
        typeof response !== "object"
      ) {
        throw this.createInvalidResponseError();
      }

      return response;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw this.createInvalidResponseError();
    }
  };

  validateDescription = (description) => {
    if (
      typeof description !== "string" ||
      !CANVAS_GENERATION_TEXT_PATTERN.test(description)
    ) {
      throw this.createInvalidResponseError();
    }

    const wordCount = description.trim().split(/\s+/).length;

    if (
      wordCount < CANVAS_GENERATION_ENTRY_POLICY.MIN_DESCRIPTION_WORDS ||
      wordCount > CANVAS_GENERATION_ENTRY_POLICY.MAX_DESCRIPTION_WORDS
    ) {
      throw this.createInvalidResponseError();
    }
  };

  validateHypothesis = (hypothesis, uniqueHypotheses) => {
    if (typeof hypothesis !== "string") {
      throw this.createInvalidResponseError();
    }

    const entry = hypothesis.trim();

    if (
      !entry ||
      entry.length > CANVAS_GENERATION_ENTRY_POLICY.MAX_LENGTH ||
      !CANVAS_GENERATION_TEXT_PATTERN.test(entry) ||
      uniqueHypotheses.has(entry)
    ) {
      throw this.createInvalidResponseError();
    }

    uniqueHypotheses.add(entry);
  };

  createInvalidResponseError = () =>
    new AppError("The canvas-generation response is invalid", {
      statusCode: HTTP_STATUS.BAD_GATEWAY,
      code: ERROR_CODE.CANVAS_GENERATION_RESPONSE_INVALID,
    });
}
