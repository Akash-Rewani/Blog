import React, { useContext, useState } from 'react'
import { FaSearch } from "react-icons/fa"
import { BlogContext } from '../context/BlogContext'

const Hero = () => {

    const { search, setSearch } = useContext(BlogContext)

    return (
        <div className='h-[60vh] px-5 sm:px-20 flex flex-col items-center justify-center gap-5 w-full'>

            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-semibold  mb-6 text-center'>
                Your ideas, <span className='text-orange-400'>published</span> <br />
                with purpose
            </h1>

            <p className='max-w-xl p-2 text-center'>
                This is your space to think out loud, to share what matters, and to write without filters.
                Whether it's one word or a thousand, your story starts right here.
            </p>

            {/* Search Bar */}
            <div className='flex items-center justify-between border border-orange-400 px-2 py-1 rounded-full'>
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    placeholder="Search blogs..."
                    className='outline-none md:w-xl p-2'
                />
                <div className='w-10 h-10 bg-orange-400 flex items-center justify-center rounded-full text-white'><FaSearch /></div>
            </div>

        </div>
    )
}

export default Hero



