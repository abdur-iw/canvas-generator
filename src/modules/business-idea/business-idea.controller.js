import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { BusinessIdeaService } from "./business-idea.service.js";

export class BusinessIdeaController {
  constructor() {
    this.businessIdeaService = new BusinessIdeaService();
  }

  createBusinessIdea = async (request, response, next) => {
    try {
      const businessIdea = await this.businessIdeaService.createBusinessIdea({
        userId: request.user.id,
        ...request.validatedBody,
      });
      response.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };

  getBusinessIdeas = async (request, response, next) => {
    try {
      const businessIdeas =
        await this.businessIdeaService.findBusinessIdeasByUserId({
          userId: request.user.id,
          query: request.query,
        });
      response.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdeas,
      });
    } catch (error) {
      next(error);
    }
  };

  getBusinessIdea = async (request, response, next) => {
    try {
      const businessIdea = this.businessIdeaService.getBusinessIdeaDetail(
        request.businessIdea,
      );
      response.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };

  enhanceBusinessIdea = async (request, response, next) => {
    try {
      const businessIdea = await this.businessIdeaService.enhanceBusinessIdea({
        businessIdea: request.businessIdea,
        userId: request.user.id,
        correlationId: request.correlationId,
      });
      response.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };
}
