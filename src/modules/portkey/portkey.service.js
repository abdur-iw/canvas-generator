import { portkeyConfig } from "../../config/portkey.config.js";
import { PortkeyClient } from "./portkey.client.js";
import { PortkeyResponseMapper } from "./portkey-response.mapper.js";

export class PortkeyService {
  constructor() {
    this.portkeyClient = new PortkeyClient();
    this.portkeyResponseMapper = new PortkeyResponseMapper();
  }

  enhanceBusinessIdea = async ({
    originalIdea,
    userId,
    businessIdeaId,
    correlationId,
  }) => {
    const startedAt = process.hrtime.bigint();
    const promptCompletion = await this.portkeyClient.createPromptCompletion({
      promptId: portkeyConfig.businessIdeaPromptId,
      variables: { businessIdea: originalIdea },
    });
    const result =
      this.portkeyResponseMapper.toPromptCompletion(promptCompletion);
    const durationMilliseconds =
      Number(process.hrtime.bigint() - startedAt) / 1e6;

    console.info({
      correlationId,
      userId,
      businessIdeaId,
      provider: "portkey",
      event: "business_idea_enhancement_completed",
      durationMilliseconds: Number(durationMilliseconds.toFixed(2)),
      model: result.model,
      usage: result.usage,
    });

    return result;
  };

  generateCanvas = async ({
    description,
    canvasType,
    categoryNamesStr,
    userId,
    businessIdeaId,
    correlationId,
  }) => {
    const startedAt = process.hrtime.bigint();
    const promptCompletion = await this.portkeyClient.createPromptCompletion({
      promptId: portkeyConfig.canvasGenerationPromptId,
      variables: { description, canvasType, categoryNamesStr },
    });
    const result =
      this.portkeyResponseMapper.toPromptCompletion(promptCompletion);
    const durationMilliseconds =
      Number(process.hrtime.bigint() - startedAt) / 1e6;

    console.info({
      correlationId,
      userId,
      businessIdeaId,
      provider: "portkey",
      event: "canvas_generation_completed",
      durationMilliseconds: Number(durationMilliseconds.toFixed(2)),
      model: result.model,
      usage: result.usage,
    });

    return result;
  };
}
