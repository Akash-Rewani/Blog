import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { BlogContext } from "../context/BlogContext";

const AddBlog = () => {
    const navigate = useNavigate();
    const { backendUrl } = useContext(BlogContext)

    const [formData, setFormData] = useState({
        title: "",
        subTitle: "",
        description: "",
        category: "Lifestyle",
        isPublished: false,
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    // Handle text change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Submit blog
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            return toast.error("Please upload an image");
        }

        try {
            setLoading(true);

            const data = new FormData();

            data.append("image", image);
            data.append("title", formData.title);
            data.append("subTitle", formData.subTitle);
            data.append("description", formData.description);
            data.append("category", formData.category);
            data.append("isPublished", formData.isPublished);

            const res = await axios.post(
                `${backendUrl}/blog/add`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                    },
                }
            );

            if (res.data.success) {
                toast.success("Blog added successfully!");
                navigate("/");
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Error adding blog");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8">
                <button
                    onClick={() => navigate('/')}
                    className="mb-6 text-sm text-orange-500 hover:underline cursor-pointer"
                >
                    ← Back to Blogs
                </button>

                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Add New Blog
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Blog Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                        />
                    </div>

                    {/* Subtitle */}
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Sub Title
                        </label>
                        <input
                            type="text"
                            name="subTitle"
                            value={formData.subTitle}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Category
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                        >
                            <option>Lifestyle</option>
                            <option>Technology</option>
                            <option>Startup</option>
                            <option>Finance</option>
                        </select>
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Blog Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full border border-gray-300 rounded-lg p-3"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-600">
                            Blog Description
                        </label>
                        <textarea
                            rows="6"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                        ></textarea>
                    </div>

                    {/* Publish Toggle */}
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            name="isPublished"
                            checked={formData.isPublished}
                            onChange={handleChange}
                            className="w-5 h-5 accent-orange-500"
                        />
                        <span className="text-sm text-gray-700 font-medium">
                            Publish Immediately
                        </span>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full cursor-pointer bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        {loading ? "Adding..." : "Add Blog"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBlog;

