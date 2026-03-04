import express from 'express';
import { createExpense, getAllExpenses, deleteExpense } from '../controllers/expenses.controller.js';
import { basicAuth } from '../middleware/auth.js';

const expensesRouter = express.Router();

expensesRouter.use(basicAuth); 

expensesRouter.get('/', getAllExpenses);
expensesRouter.post('/', createExpense);
expensesRouter.delete('/:id', deleteExpense);

export default expensesRouter;