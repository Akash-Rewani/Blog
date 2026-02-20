import React, { useContext, useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import { BlogContext } from "../context/BlogContext"

const EditBlog = () => {
    const { backendUrl } = useContext(BlogContext)
    const { id } = useParams()
    const navigate = useNavigate()
    const token = localStorage.getItem("accessToken")

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
    })

    const [image, setImage] = useState(null)

    //  Fetch Existing Blog
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const { data } = await axios.get(
                    `${backendUrl}/blog/${id}`
                )

                if (data.success) {
                    setFormData({
                        title: data.blog.title,
                        description: data.blog.description,
                        category: data.blog.category,
                    })
                }

            } catch (error) {
                console.log(error)
            }
        }

        fetchBlog()
    }, [id])

    //  Handle Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    //  Submit Update
    const handleUpdate = async (e) => {
        e.preventDefault()

        try {
            const data = new FormData()

            data.append("title", formData.title)
            data.append("description", formData.description)
            data.append("category", formData.category)

            if (image) {
                data.append("image", image)
            }

            const res = await axios.put(
                `${backendUrl}/blog/update/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            if (res.data.success) {
                navigate("/dashboard")
            }

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="px-5 sm:px-20 py-10">
            <h2 className="text-2xl font-bold mb-6">Edit Blog</h2>

            <form onSubmit={handleUpdate} className="flex flex-col gap-4 sm:w-1/2">

                {/* Title */}
                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Title"
                    className="border p-2 rounded"
                />

                {/* Category */}
                <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                    className="border p-2 rounded"
                />

                {/* Image Upload */}
                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="border p-2 rounded"
                />

                {/* Description */}
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Description"
                    rows={6}
                    className="border p-2 rounded"
                />

                <button className="bg-orange-400 text-white py-2 rounded hover:bg-orange-500 cursor-pointer">
                    Update Blog
                </button>
            </form>
        </div>
    )
}

export default EditBlog
