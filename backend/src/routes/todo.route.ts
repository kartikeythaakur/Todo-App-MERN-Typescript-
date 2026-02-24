import { Router } from 'express';
import {
  addTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from '../controllers/todo.controller';

const router: Router = Router();


router.post('/', addTodo);
router.get('/', getTodos);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);
// router.get('/:id', getTodoById);

export default router;