import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { BlogContext } from '../context/BlogContext'

const BlogDetails = () => {
    const { backendUrl } = useContext(BlogContext)
    const { id } = useParams()
    const navigate = useNavigate()

    const [blog, setBlog] = useState(null)

    const fetchBlog = async () => {
        try {
            const { data } = await axios.get(
                `${backendUrl}/blog/${id}`
            )

            if (data.success) {
                setBlog(data.blog)
            }

        } catch (error) {
            console.error("Error fetching blog:", error)
        }
    }

    useEffect(() => {
        fetchBlog()
    }, [id])

    return blog ? (
        <div className="px-5 sm:px-20 xl:px-40 py-10">

            <button
                onClick={() => navigate(-1)}
                className="mb-6 text-sm text-orange-500 hover:underline cursor-pointer"
            >
                ← Back to Blogs
            </button>

            <img
                src={blog.image}
                alt={blog.title}
                className="w-full max-h-96 object-cover rounded-xl shadow-lg"
            />

            <div className="mt-8">

                <span className="text-xs uppercase bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
                    {blog.category}
                </span>

                <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-4 leading-tight">
                    {blog.title}
                </h1>

                <div className="text-sm text-gray-500 mb-6">
                    Published on {new Date(blog.createdAt).toDateString()}
                </div>

                <div
                    className="prose max-w-none text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: blog.description }} />
            </div>
        </div>
    ) : (
        <div className='text-3xl text-center p-10 mt-36'>
            Blog is loading...
        </div>
    )
}

export default BlogDetails
