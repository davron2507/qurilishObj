import mongoose from "mongoose";


const projectsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    worker: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    }],
    startDate:{
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['planning','active','complited'],
    },
    expenses:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'expenses',
        required: true
    }]

},
{
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}

})

export default mongoose.model('projects', projectsSchema)