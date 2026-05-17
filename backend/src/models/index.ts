import { Sequelize } from 'sequelize';
import { initUserModel } from './User';
import { initTaskModel, associateTask } from './Task';

const env = process.env.NODE_ENV || 'development';
const config = require('../config/database.js')[env];

const sequelize = config.dialect === 'sqlite'
  ? new Sequelize({
      dialect: 'sqlite',
      storage: config.storage,
      logging: config.logging,
    })
  : new Sequelize(
      config.database,
      config.username,
      config.password,
      {
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        logging: config.logging,
      }
    );

const User = initUserModel(sequelize);
const Task = initTaskModel(sequelize);

User.hasMany(Task, {
  foreignKey: 'user_id',
  as: 'tasks',
});
associateTask();

export { sequelize, User, Task };
