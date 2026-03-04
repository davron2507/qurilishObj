import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        mongoose.connect(process.env.DB_URL)
        console.log("DB connected...");
        
    } catch (error) {
        throw error
    }
}

export default connectDB 