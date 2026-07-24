import { databasePool } from "./mysql.connection.js";

export const executeInTransaction = async (callback) => {
  const connection = await databasePool.getConnection();

  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    try {
      await connection.rollback();
    } catch {
      // Preserve the original workflow error.
    }

    throw error;
  } finally {
    connection.release();
  }
};
