import express from 'express';
import dotenv from 'dotenv';
import connectDB from './dbconfig.js';
import cors from "cors";
import Task from './Task.js';

dotenv.config();
connectDB();

const app= express();

app.use(express.json());
app.use(cors());

app.post("/add-task",async(req,res)=>{

    try{

        const {title,description}=req.body;

        const newTask= new Task({
            title,
            description
        });

        await newTask.save();

        res.status(201).json({message:"Task added successfully", task:newTask});


    }catch(error){
        res.status(500).json({message:"Error adding task", error:error.message});
    }
     
})

app.get("/tasks",async(req,res)=>{

    try{

        const tasks=await Task.find();
        res.status(200).json({
            success:true,
            tasks,
        });

    }catch(error){
         res.status(500).json({
      success: false,
      message: error.message,
    });

    }
});

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
})