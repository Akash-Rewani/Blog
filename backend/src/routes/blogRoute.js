import express from "express";
import { upload } from "../middlewares/multer.js";
import { addBlog, deleteBlog, getAllBlogs, getMyBlogs, getSingleBlog, updateBlog } from "../controllers/blogController.js";
import { authUser } from "../middlewares/authUser.js";

const blogRoute = express.Router();

blogRoute.post("/add", authUser, upload.single("image"), addBlog);
blogRoute.get("/all", getAllBlogs);
blogRoute.get("/my-blogs", authUser, getMyBlogs);
blogRoute.get("/:id", getSingleBlog);
blogRoute.delete("/delete/:id", authUser, deleteBlog);
blogRoute.put("/update/:id", authUser, upload.single("image"), updateBlog)



export default blogRoute;
