import mongoose from "mongoose";

const expensesSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'projects',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
        required: true
    },
    category: {
        type: String,
        enum: ['materials','labor','equipment','other'],
        required: true
    }
},
{
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}

})
export default mongoose.model('expenses', expensesSchema)