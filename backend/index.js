import express from 'express';
import dotenv from 'dotenv';
import connectDB from './dbconfig.js';
import cors from "cors";
import Task from './Task.js';
import User from "./User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import auth from "./middleware/auth.js";

dotenv.config();
connectDB();

const app= express();


app.use(express.json());
app.use(cors());

app.post("/add-task",auth,async(req,res)=>{

    try{

        const {title,description}=req.body;

        const newTask= new Task({
            title,
            description,
            userId: req.userId
        });

        await newTask.save();

        res.status(201).json({message:"Task added successfully", task:newTask});


    }catch(error){
        res.status(500).json({message:"Error adding task", error:error.message});
    }
     
})

app.get("/tasks",auth,async(req,res)=>{

    try{

        const tasks=await Task.find({
                userId: req.userId
        });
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

app.delete("/delete-task/:id", auth, async (req, res) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Check owner
    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

app.put("/update-task/:id", auth, async (req, res) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      task: updatedTask,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

app.post("/signup",async(req,res)=>{
    try{

        const{name,email,password}=req.body;

        const existingUser=await User.findOne({
            email,
        });

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exists with this email",
            })
        }

        const hashedPassword=await bcrypt.hash(
            password,
            10
        );

        const user= new User({
            name,
            email,
            password:hashedPassword,
        })

         await user.save();

          res.status(201).json({
      success: true,
      message: "User registered successfully",
    });

    }catch(error){

           res.status(500).json({
      success: false,
      message: error.message,
    });

    }
})

app.get("/task/:id", auth, async (req, res) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      task,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

app.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    // user find karo
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    // password compare karo
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // token generate karo
    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });

  } catch (error) {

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