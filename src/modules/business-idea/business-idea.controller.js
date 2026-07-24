import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { BusinessIdeaService } from "./business-idea.service.js";

export class BusinessIdeaController {
  constructor() {
    this.businessIdeaService = new BusinessIdeaService();
  }

  createBusinessIdea = async (req, res, next) => {
    try {
      const businessIdea = await this.businessIdeaService.createBusinessIdea({
        userId: req.user.id,
        ...req.validatedBody,
      });
      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };

  listBusinessIdeas = async (req, res, next) => {
    try {
      const businessIdeas =
        await this.businessIdeaService.findBusinessIdeasByUserId({
          userId: req.user.id,
          query: req.query,
        });
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdeas,
      });
    } catch (error) {
      next(error);
    }
  };

  getBusinessIdeaById = async (req, res, next) => {
    try {
      const businessIdea = this.businessIdeaService.getBusinessIdeaDetail(
        req.businessIdea,
      );
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };

  selectBusinessIdeaVersion = async (req, res, next) => {
    try {
      const businessIdea =
        await this.businessIdeaService.selectBusinessIdeaVersion({
          businessIdea: req.businessIdea,
          selectionType: req.validatedBody.selectionType,
          userId: req.user.id,
        });
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };

  enhanceBusinessIdea = async (req, res, next) => {
    try {
      const businessIdea = await this.businessIdeaService.enhanceBusinessIdea({
        businessIdea: req.businessIdea,
        userId: req.user.id,
        correlationId: req.correlationId,
      });
      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: businessIdea,
      });
    } catch (error) {
      next(error);
    }
  };
}
