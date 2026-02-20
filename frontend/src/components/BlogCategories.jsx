import React, { useContext, useEffect, useState } from 'react'
import BlogCard from './BlogCard'
import { blogCategories } from '../assets/assets'
import { BlogContext } from '../context/BlogContext'

const pageSize = 4

const BlogCategories = () => {

    const { blogs, category, setCategory} = useContext(BlogContext)

    const [currentPage, setCurrentPage] = useState(0);


    const totalBlogs = blogs.length;
    const noOfPages = Math.ceil(totalBlogs / pageSize);
    const start = currentPage * pageSize;
    const end = start + pageSize;

    const handleClicked = (n) => {
        setCurrentPage(n);
    };

    return (
        <>
            {/* Categories */}
            <div className='flex justify-center items-center gap-2 px-5 sm:px-20 py-5'>
                {blogCategories.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => setCategory(item)}
                        className={`p-2 w-24 cursor-pointer rounded-full transition ${category === item
                            ? 'bg-amber-500 text-white'
                            : 'bg-gray-200'
                            }`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {/* Blog Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 px-5 sm:px-20 py-5 justify-items-center'>
                {blogs.slice(start, end).map((blog) => (
                    <BlogCard
                        key={blog._id}
                        _id={blog._id}
                        image={blog.image}
                        title={blog.title}
                        description={blog.description}
                        category={blog.category}
                    />
                ))}
            </div>

            <div className='text-center mt-5'>
                <button
                    disabled={currentPage === 0}
                    className="cursor-pointer text-orange-500"
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                    Prev
                </button>
                {[
                    ...Array(noOfPages)
                        .keys()
                        .map((n) => (
                            <button
                                onClick={() => handleClicked(n)}
                                className={`py-2 px-5 border border-amber-500 mx-2 cursor-pointer ${n === currentPage ? 'border-amber-950 text-orange-500' : ''}`}
                                key={n}
                            >
                                {n}
                            </button>
                        )),
                ]}
                <button
                    disabled={currentPage === noOfPages - 1}
                    className="cursor-pointer text-orange-500"
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                    Next
                </button>
            </div>
        </>
    )
}

export default BlogCategories
