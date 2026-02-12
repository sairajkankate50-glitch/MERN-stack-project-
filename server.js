import express from 'express'
import cors from 'cors'
import todoRoutes from './routes/todoroute.js'
import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config()

const app = express()
app.use(cors());
app.use(express.json())

console.log("Mongo URI:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.use("/api/todos",todoRoutes)
app.get("/", (req, res) => {
  res.send("Server is working");
});


const PORT = 5000;
app.listen(PORT,()=>{
    console.log(`app listing on port${PORT}`)
})
