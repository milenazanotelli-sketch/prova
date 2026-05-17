import fs from 'fs';
import path from 'path';
import app from './app';
import { sequelize } from './models';
import { AppConfig } from './config/app.config';

const ensureSqliteDir = (): void => {
  if (sequelize.getDialect() !== 'sqlite') return;
  const storage = (sequelize.config as { storage?: string }).storage;
  if (storage && storage !== ':memory:') {
    const dir = path.dirname(storage);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
};

const start = async (): Promise<void> => {
  try {
    ensureSqliteDir();
    await sequelize.sync();
    console.log('Database schema synchronized');

    app.listen(AppConfig.server.port, () => {
      console.log(`Server is running on port ${AppConfig.server.port}`);
      console.log(`Environment: ${AppConfig.server.env}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();
