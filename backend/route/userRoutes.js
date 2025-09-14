import express from "express"
import { deletePost, getAll, getPostByCategoryId, newPost, postUpdate, SinglePostByID } from "../controller/userController.js";

const route=express.Router()

route.get("/",getAll)
route.get("/:id",SinglePostByID)
route.post("/",newPost)
route.put("/:id",postUpdate)
route.delete("/:id",deletePost)
route.get("/category/:categoryId",getPostByCategoryId)

export {route}