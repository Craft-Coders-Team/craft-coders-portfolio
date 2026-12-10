import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Craft Coders API is running on port ${PORT}.`);
    });
  } catch (error) {
    console.error('Failed to start the API:', error.message);
    process.exit(1);
  }
};

startServer();
