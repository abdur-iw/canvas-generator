import { databasePool } from "./mysql.connection.js";

export const withTransaction = async (callback) => {
  const connection = await databasePool.getConnection();

  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    try {
      await connection.rollback();
    } catch (rollbackError) {
      console.error("Database transaction rollback failed", rollbackError);
    }

    throw error;
  } finally {
    connection.release();
  }
};
