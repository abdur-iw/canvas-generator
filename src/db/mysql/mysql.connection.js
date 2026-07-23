import mysql from "mysql2/promise";

import { databaseConfig } from "../../config/database.config.js";

export const databasePool = mysql.createPool({
  host: databaseConfig.host,
  port: databaseConfig.port,
  database: databaseConfig.name,
  user: databaseConfig.user,
  password: databaseConfig.password,

  waitForConnections: true,
  connectionLimit: databaseConfig.connectionLimit,
  queueLimit: databaseConfig.queueLimit,
});
