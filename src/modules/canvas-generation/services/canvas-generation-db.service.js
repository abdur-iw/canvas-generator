import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";
import { CANVAS_GENERATION_QUERY } from "../queries/canvas-generation.query.js";

export class CanvasGenerationDbService {
  constructor() {
    this.mysqlExecutor = mysqlExecutor;
  }

  createCanvasGeneration = async ({
    id,
    businessIdeaId,
    canvasTypeId,
    sourceIdea,
    userId,
    connection,
  }) => {
    await this.mysqlExecutor.execute({
      query: CANVAS_GENERATION_QUERY.create,
      parameters: [
        id,
        businessIdeaId,
        canvasTypeId,
        sourceIdea,
        userId,
        userId,
      ],
      connection,
    });
  };

  createEntries = async ({ entries, connection }) => {
    await this.mysqlExecutor.execute({
      query: CANVAS_GENERATION_QUERY.createEntries(entries.length),
      parameters: entries.flatMap((entry) => [
        entry.id,
        entry.canvasGenerationId,
        entry.categoryId,
        entry.entry,
        entry.state,
        entry.entryInsertionType,
        entry.draft,
        entry.sortOrder,
        entry.version,
        entry.userId,
        entry.userId,
      ]),
      connection,
    });
  };

  findCanvasGenerationById = async (canvasGenerationId) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_GENERATION_QUERY.findOwnedGenerationById,
      parameters: [canvasGenerationId],
    });

    return rows[0] ?? null;
  };

  findEntriesByGenerationId = async (canvasGenerationId) => {
    const [rows] = await this.mysqlExecutor.execute({
      query: CANVAS_GENERATION_QUERY.findEntriesByGenerationId,
      parameters: [canvasGenerationId],
    });

    return rows;
  };
}
