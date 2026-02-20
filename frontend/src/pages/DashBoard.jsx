import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BlogContext } from "../context/BlogContext";

const Dashboard = () => {
    const {backendUrl} = useContext(BlogContext)
    const navigate = useNavigate();
    const token = localStorage.getItem("accessToken");

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const fetchMyBlogs = async () => {
            try {
                const { data } = await axios.get(
                    `${backendUrl}/blog/my-blogs`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (data.success) {
                    setBlogs(data.blogs);
                }
            } catch (error) {
                console.log(error);
            }
        };

        if (token) {
            fetchMyBlogs();
        }
    }, [token]);

    const handleDelete = async (id) => {
        try {
            const { data } = await axios.delete(
                `${backendUrl}/blog/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (data.success) {
                setBlogs((prev) => prev.filter((blog) => blog._id !== id));
            }

        } catch (error) {
            console.log(error);
        }
    };


    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        navigate("/");
    };

    return token && (
        <div className="h-[90vh] flex flex-col md:flex-row">

            {/* SIDEBAR */}
            <div className="w-full md:w-64 shadow-sm md:h-[90vh] mt-2 
            flex flex-col justify-between items-center px-5 py-6">

                {/* Top Section */}
                <div className="flex md:flex-col gap-3 w-full">
                    <button
                        onClick={() => navigate('/add-blog')}
                        className="cursor-pointer w-full font-semibold text-green-600 bg-green-50 hover:bg-green-100 py-2 px-4 rounded-lg transition"
                    >
                        + Add Blog
                    </button>
                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="cursor-pointer w-full mt-4 md:mt-auto text-red-600 bg-red-50 hover:bg-red-100 py-2 px-4 rounded-lg transition"
                >
                    Logout
                </button>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex-1 px-5 sm:px-10 py-6  overflow-y-auto">

                <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h2 className="text-gray-500 text-sm">Total Blogs</h2>
                        <p className="text-3xl sm:text-4xl font-bold text-gray-800 mt-1">
                            {blogs.length}
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="mb-6 text-sm text-orange-500 hover:underline cursor-pointer"
                    >
                        ← Back to Blogs
                    </button>
                </div>

                {/* Heading */}
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-orange-400">
                    Your Blogs
                </h3>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {blogs.map((blog) => (
                        <div
                            key={blog._id}
                            onClick={() => navigate(`/blog/${blog._id}`)}
                            className="bg-white rounded-2xl shadow-sm hover:shadow-lg cursor-pointer transition duration-300 overflow-hidden"
                        >

                            <img
                                src={blog.image}
                                alt="blog"
                                className="w-full h-44 object-cover"
                            />

                            <div className="p-5">
                                <h4 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                                    {blog.title}
                                </h4>

                                <p
                                    className="text-gray-600 text-sm line-clamp-3"
                                    dangerouslySetInnerHTML={{ __html: blog.description }}
                                ></p>

                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-xs text-gray-400">
                                        {new Date(blog.createdAt).toDateString()}
                                    </span>

                                    <div className="flex gap-3">
                                        <button onClick={() => navigate(`/edit-blog/${blog._id}`)}
                                            className="cursor-pointer text-blue-500 hover:text-blue-700 text-sm font-medium"
                                        >
                                            Edit
                                        </button>

                                        <button onClick={() => handleDelete(blog._id)}
                                            className="text-red-500 cursor-pointer hover:text-red-700 text-sm font-medium"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {blogs.length === 0 && (
                        <p className="text-gray-500 col-span-full">
                            You haven’t uploaded any blogs yet.
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
