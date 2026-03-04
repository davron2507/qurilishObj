import env from 'dotenv'
import connectDB from './config/db.js'
import app from './app.js'
env.config()

connectDB()

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>{console.log("Server is running .. ")})