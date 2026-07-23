import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { databasePool } from "./mysql.connection.js";
import { mysqlExecutor } from "./mysql.executor.js";

const CURRENT_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));

const getSqlFiles = async (directoryName) => {
  const directoryPath = path.join(CURRENT_DIRECTORY, directoryName);
  const entries = await readdir(directoryPath);

  return entries.filter((entry) => entry.endsWith(".sql")).sort();
};

const getStatements = (sql) =>
  sql
    .split(/;\s*(?:\r?\n|$)/)
    .map((statement) => statement.trim())
    .filter(Boolean);

export const runSqlDirectory = async (directoryName) => {
  const files = await getSqlFiles(directoryName);

  for (const fileName of files) {
    const filePath = path.join(CURRENT_DIRECTORY, directoryName, fileName);
    const sql = await readFile(filePath, "utf8");

    for (const query of getStatements(sql)) {
      await mysqlExecutor.execute({ query });
    }

    console.info(`Applied ${directoryName}/${fileName}`);
  }
};

export const closeDatabasePool = async () => databasePool.end();
