require('dotenv').config();
const path = require('path');

const sqlitePath = process.env.DB_STORAGE
  || path.resolve(__dirname, '..', '..', 'data', 'task_manager.sqlite');

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: sqlitePath,
    logging: false,
  },
  test: {
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false,
  },
  production: {
    dialect: 'sqlite',
    storage: sqlitePath,
    logging: false,
  },
};
