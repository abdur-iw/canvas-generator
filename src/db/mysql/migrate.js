import { closeDatabasePool, runSqlDirectory } from "./sql-file-runner.js";

try {
  await runSqlDirectory("migrations");
} finally {
  await closeDatabasePool();
}
