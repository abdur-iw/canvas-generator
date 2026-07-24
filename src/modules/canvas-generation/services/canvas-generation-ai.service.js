import { PortkeyService } from "../../portkey/portkey.service.js";

export class CanvasGenerationAiService {
  constructor() {
    this.portkeyService = new PortkeyService();
  }

  generateCanvas = async ({
    selectedIdea,
    canvasType,
    categories,
    userId,
    businessIdeaId,
    correlationId,
  }) =>
    this.portkeyService.generateCanvas({
      description: selectedIdea,
      canvasType,
      categoryNamesStr: categories.map(({ name }) => name).join(", "),
      userId,
      businessIdeaId,
      correlationId,
    });
}
