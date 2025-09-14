import mongoose from "mongoose"

const userSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },

    content:{
        type:String,
        required:true
    },

    category:{
        type:String,
        required:true

        // type:mongoose.Schema.Types.ObjectId,
        // ref:"CategorySchema",//to use populate 
        // required:true
    },
    
    author:{
        type:String
    },

    image:{
        type:String
    },

    createdAt:{
        type:Date,
        default:Date.now
    },

    updatedAt:{
        type:Date,
         default:Date.now
    }

})

export default mongoose.model("PostSchema",userSchema)