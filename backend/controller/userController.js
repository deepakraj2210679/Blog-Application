import PostSchema  from "../model/userModel.js";
import CategorySchema from '../model/category.js'


//get all post
const getAll=async(req,res)=>{
    try{
        const posts=await PostSchema.find();
        res.json(posts);

    }
    catch(error){
        res.json({message:error.message});
    }
}

//get single post by id
const SinglePostByID=async(req,res)=>{
    try{
        const posts=await PostSchema.findById(req.params.id);
        if(!posts)
        {
            return res.json({message:"Post not found"});
        }
        return res.json(posts);
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}


//Create a new post 
const newPost=async(req,res)=>{

    const post=new PostSchema({
            title:req.body.title,
            content:req.body.content,
            category:req.body.category,
            author:req.body.author,
            image:req.body.image
        });

    try{
        const newpost= await post.save();
        // res.json(newpost);
          res.json({message:"new post posted"})
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}

//update the post
const postUpdate=async(req,res)=>{

    try{
        const posts=await PostSchema.findById(req.params.id);
        if(!posts)
        {
            return res.json({message:"Post not found"});
        }
        posts.title=req.body.title || posts.title;
        posts.content=req.body.content || posts.content;
        posts.category=req.body.category || posts.category;
        posts.author=req.body.author || posts.author;
        posts.image=req.body.image || posts.image;
        posts.updatedAt=Date.now();

        const updatedPost=await posts.save();
        // res.json(updatedPost);
        res.json({message:"post updated"})
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}

//delete a post
const deletePost=async(req,res)=>{
    try{
        const posts=await PostSchema.findById(req.params.id);
        if(!posts)
        {
            return res.json({message:"Post not found"});
        }
        await PostSchema.findByIdAndDelete(posts._id);
        res.json({message:"Post Deleted"});
    }

    catch(error)
    {
        res.json({message:error.message});
    }
}

//fetch post by CatergoryId

const getPostByCategoryId=async(req,res)=>{

    try{
        const categoryId=req.params.categoryId;

        const categoryExit=await CategorySchema.findById(categoryId);
        if(!categoryExit)
        {
            res.json({message:"Invalid category Id"})
        }
        // const posts=await PostSchema.find({category:categoryId})
        const posts=await PostSchema.find({category:categoryId}).populate("category")
        res.json(posts);
    }
    catch(error)
    {
        res.json({message:error.message});
    }

}
export {getAll,SinglePostByID,newPost,postUpdate,deletePost,getPostByCategoryId}