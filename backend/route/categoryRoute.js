import express from "express"
import { categoryUpdate, deleteCategory, getAllCategory, newCategory, SingleCategoryByID } from "../controller/categoriesController.js"
const route1=express.Router()

route1.get("/",getAllCategory)
route1.get("/:id",SingleCategoryByID)
route1.post("/",newCategory)
route1.put("/:id",categoryUpdate)
route1.delete("/:id",deleteCategory)

export {route1}