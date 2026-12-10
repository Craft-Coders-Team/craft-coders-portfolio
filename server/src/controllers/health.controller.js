import mongoose from 'mongoose';

export const getHealth = (req, res) => {
  void req;
  const databaseState =
    mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  const isHealthy = databaseState === 'connected';

  return res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    message: isHealthy
      ? 'API is running.'
      : 'API is running, but the database is unavailable.',
    data: {
      status: isHealthy ? 'ok' : 'degraded',
      database: databaseState,
      timestamp: new Date().toISOString(),
    },
  });
};
