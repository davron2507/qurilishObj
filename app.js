import express from 'express'
import usersRouter from './routes/users.router.js'
import projectsRouter from './routes/projects.router.js'
import expensesModel from './model/expenses.model.js'
import expensesRouter from './routes/expenses.router.js'
const app = express()

app.use(express.json())

app.use('/api/v1/users', usersRouter)
app.use('/api/v1/projects', projectsRouter)
app.use('/api/v1/expenses', expensesRouter)
export default app