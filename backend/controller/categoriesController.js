import CategorySchema from '../model/category.js'

//get all category
const getAllCategory=async(req,res)=>{

    try{
        const categories=await CategorySchema.find();
        res.json(categories);
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}

//get single category by id
const SingleCategoryByID=async(req,res)=>{
    try{
        const category=await CategorySchema.findById(req.params.id);
        if(!category)
        {
            return res.json({message:"category not found"});
        }
        return res.json(category);
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}


const newCategory=async(req,res)=>{

    const post=new CategorySchema({
            name:req.body.name,
            slug:req.body.slug,
            description:req.body.description,
        });

    try{
        const newpost= await post.save();
        // res.json(newpost);
          res.json({message:"new Category Created"})
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}

const categoryUpdate=async(req,res)=>{

    try{
        const category=await CategorySchema.findById(req.params.id);
        if(!category)
        {
            return res.json({message:"Category not found"});
        }
        category.name=req.body.name || category.name;
        category.slug=req.body.slug || category.slug;
        category.description=req.body.description || category.description;
        category.updatedAt=Date.now();

        const updatedCategory=await category.save();
        // res.json(updatedPost);
        res.json({message:"Category updated"})
    }
    catch(error)
    {
        res.json({message:error.message});
    }
}

const deleteCategory=async(req,res)=>{
    try{
        const category=await CategorySchema.findById(req.params.id);
        if(!category)
        {
            return res.json({message:"Category not found"});
        }
        await CategorySchema.findByIdAndDelete(category._id);
        res.json({message:"Category Deleted"});
    }

    catch(error)
    {
        res.json({message:error.message});
    }
}
export {getAllCategory,SingleCategoryByID,newCategory,categoryUpdate,deleteCategory}