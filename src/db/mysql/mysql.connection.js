import mysql from "mysql2/promise";

import { environmentConfig } from "../../config/environment.config.js";

export const databasePool = mysql.createPool({
  host: environmentConfig.database.host,
  port: environmentConfig.database.port,
  database: environmentConfig.database.name,
  user: environmentConfig.database.user,
  password: environmentConfig.database.password,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
