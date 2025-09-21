import express from 'express'
import User from './models/userModel.js';
import connectDB from './config/db.js';

const app=express()
app.use(express.json())


app.post('/SignUp',async(req,res)=>{
  try{

    const {firstname,lastname}=req.body;
    const newUser= new User({firstname,lastname})
    await newUser.save()
    res.status(200).send("User Registered")

  }catch(err){
    res.status(500).send("Server Error")
  }
})


connectDB().then(()=>{
    console.log("✅ DB Connected Successfully");

    app.listen(3000,()=>{
      console.log("🚀 Server running on http://localhost:3000");
      
    }) 
}).catch((err)=>{
  console.log("❌ DB Connection Failed");
  
})