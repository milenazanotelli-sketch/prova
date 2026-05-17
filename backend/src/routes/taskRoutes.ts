import { Router } from 'express';
import { body } from 'express-validator';
import TaskController from '../controllers/TaskController';
import TaskService from '../services/TaskService';
import TaskRepository from '../repositories/TaskRepository';
import authMiddleware from '../middlewares/authMiddleware';

const router = Router();

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

router.use(authMiddleware);

router.get('/', taskController.getTasks);

router.post(
  '/',
  [
    body('title')
      .trim()
      .notEmpty().withMessage('Title is required')
      .isLength({ max: 255 }).withMessage('Title must be at most 255 characters'),
    body('description').optional({ nullable: true }).isString().trim()
      .isLength({ max: 5000 }).withMessage('Description must be at most 5000 characters'),
  ],
  taskController.createTask
);

router.put(
  '/:id',
  [
    body('title')
      .optional()
      .trim()
      .notEmpty().withMessage('Title cannot be empty')
      .isLength({ max: 255 }).withMessage('Title must be at most 255 characters'),
    body('description').optional({ nullable: true }).isString().trim()
      .isLength({ max: 5000 }).withMessage('Description must be at most 5000 characters'),
  ],
  taskController.updateTask
);

router.delete('/:id', taskController.deleteTask);

export default router;
