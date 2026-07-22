import { closeDatabasePool, runSqlDirectory } from "./sql-file-runner.js";

try {
  await runSqlDirectory("seeds");
} finally {
  await closeDatabasePool();
}
