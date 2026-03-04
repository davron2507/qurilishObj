import Expense from '../model/expenses.model.js';
import Project from '../model/projects.model.js';

export const createExpense = async (req, res) => {
    try {
        const { project, title, amount, date, category } = req.body;

        const newExpense = new Expense({ project, title, amount, date, category });
        const savedExpense = await newExpense.save();

        await Project.findByIdAndUpdate(project, {
            $push: { expenses: savedExpense._id }
        });

        res.status(201).json({
            message: "Xarajat saqlandi va loyihaga biriktirildi",
            data: savedExpense
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find().populate({path: 'project'});
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if (!expense) return res.status(404).json({ message: "Xarajat topilmadi" });

        await Project.findByIdAndUpdate(expense.project, {
            $pull: { expenses: expense._id }
        });

        res.status(200).json({ message: "Xarajat o'chirildi" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};