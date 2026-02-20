import React from 'react'
import { useNavigate } from 'react-router-dom'

const BlogCard = ({ title, description, category, image, _id }) => {

    const navigate = useNavigate()

    return (
        <div onClick={() => navigate(`/blog/${_id}`)} className='bg-white rounded-xl overflow-hidden shadow-xs shadow-orange-400 max-w-2xs cursor-pointer'>

            <img
                src={image}
                alt={title}
                className='w-full h-48 object-cover'
            />

            <div className='p-4'>
                <span className='text-xs text-orange-600 uppercase  bg-orange-100 p-2 rounded-full'>
                    {category}
                </span>

                <h5 className='text-lg font-semibold mt-2 mb-2 line-clamp-2'>
                    {title}
                </h5>

                <p
                    className='text-gray-600 text-sm line-clamp-3'
                    dangerouslySetInnerHTML={{ __html: description }}></p>

            </div>

        </div>
    )
}

export default BlogCard
