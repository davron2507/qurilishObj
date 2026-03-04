import express from 'express';
import { 
    getAllProjects, 
    getProjectById, 
    createProject, 
    updateProject, 
    deleteProject 
} from '../controllers/projects.controller.js';
import { basicAuth, isAdmin } from '../middleware/auth.js';

const projectsRouter = express.Router();


projectsRouter.use(basicAuth);

projectsRouter.get('/', getAllProjects);
projectsRouter.get('/:id', getProjectById);
projectsRouter.post('/', isAdmin, createProject);
projectsRouter.put('/:id', isAdmin, updateProject);
projectsRouter.delete('/:id', isAdmin, deleteProject);

export default projectsRouter;