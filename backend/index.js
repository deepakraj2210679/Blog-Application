//express
import express from "express"
import bodyparser from 'body-parser'
import cors from "cors"
import { route } from "./route/userRoutes.js";
import mongoose from 'mongoose'
import { route1 } from "./route/categoryRoute.js";
const app=express();

// app.get("/",(req,res)=>{
//     res.send("hello world")
// })
mongoose.connect("mongodb://localhost:27017/blog").then(()=>{  //connection string in the mongodb app--->mongodb://localhost:27017
    console.log("Mongodb connected successfully")
})
.catch((error)=>console.log('db error',error))

app.listen(3000,()=>{
       console.log("The application is running in the port 3000")
})


app.use(bodyparser.json())
app.use(cors())

app.use("/api/posts",route)
app.use("/api/categories",route1)

