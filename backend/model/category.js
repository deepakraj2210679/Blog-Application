import mongoose from "mongoose"

const Category=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },

    slug:{
        type:String,
        required:true,
        unique:true
    },

    description:{
        type:String,
        required:false,
    }

},{
    timestamps:true//it will automatically create a createdAt and updateAt fields
});

export default mongoose.model("CategorySchema",Category)