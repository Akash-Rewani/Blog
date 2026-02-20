import blogSchema from "../models/blogSchema.js";
import { v2 as cloudinary } from "cloudinary";

export const addBlog = async (req, res) => {
    try {
        const { title, subTitle, description, category, isPublished } = req.body;

        const imageFile = req.file;


        if (!title || !description || !category || !imageFile) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
            });
        }


        const result = await cloudinary.uploader.upload(imageFile.path, {
            folder: "blogs",
        });


        const blog = await blogSchema.create({
            title,
            subTitle,
            description,
            category,
            image: result.secure_url,
            author: req.userId,
            isPublished: isPublished ?? false,
        });

        res.status(201).json({
            success: true,
            message: "Blog Added Successfully",
            blog,
        });

    } catch (error) {
        console.error("Add Blog Error:", error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await blogSchema.find().sort({ createdAt: -1 });
        // newest blogs first
        res.status(200).json({
            success: true,
            blogs,
        });
    } catch (error) {
        console.error("Get Blogs Error:", error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const getSingleBlog = async (req, res) => {
    try {
        const blog = await blogSchema.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        res.status(200).json({
            success: true,
            blog
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getMyBlogs = async (req, res) => {
    try {
        const blogs = await blogSchema.find({ author: req.userId });
        res.json({ success: true, blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};



export const deleteBlog = async (req, res) => {
    try {
        const blog = await blogSchema.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }

        if (blog.author.toString() !== req.userId) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        await blogSchema.findByIdAndDelete(req.params.id);

        res.json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        console.log("DELETE ERROR:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};



export const updateBlog = async (req, res) => {
    try {
        const { id } = req.params

        const updateFields = {
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
        }

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path)

            updateFields.image = result.secure_url
        }

        const updatedBlog = await blogSchema.findByIdAndUpdate(
            id,
            updateFields,
            { new: true }
        )

        return res.status(200).json({
            success: true,
            blog: updatedBlog
        })

    } catch (error) {
        console.log("UPDATE ERROR:", error)
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
}
