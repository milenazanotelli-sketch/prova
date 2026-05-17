import { Model, DataTypes, Sequelize, Optional } from 'sequelize';
import User from './User';

interface TaskAttributes {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  created_at: Date;
  updated_at: Date;
}

interface TaskCreationAttributes extends Optional<TaskAttributes, 'id' | 'description' | 'created_at' | 'updated_at'> {}

class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
  public id!: number;
  public user_id!: number;
  public title!: string;
  public description!: string | null;
  public created_at!: Date;
  public updated_at!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export const initTaskModel = (sequelize: Sequelize): typeof Task => {
  Task.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'Tasks',
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id'],
          name: 'idx_tasks_user_id',
        },
      ],
    }
  );

  return Task;
};

export const associateTask = (): void => {
  Task.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
  });
};

export default Task;
