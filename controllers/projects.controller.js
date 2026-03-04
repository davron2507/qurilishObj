
import Project from '../model/projects.model.js';

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find().populate({path:"worker"}).populate({path: "manager"}).populate({path: "expenses"});
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate({path:"worker"})
            .populate({path: "manager"});
        
        if (!project) return res.status(404).json({ message: "Obekt topilmadi" });
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const newProject = new Project(req.body);
        await newProject.save();
        res.status(201).json(newProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "success ochirildi" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};