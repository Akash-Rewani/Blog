import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const BlogContext = createContext();

const BlogProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Fetch blogs once
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/blog/all`);
        if (data.success) {
          setBlogs(data.blogs);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchBlogs();
  }, []);

  // Filtered blogs (search + category together)
  const filteredBlogs = blogs.filter((blog) => {
    const matchCategory =
      category === "All" || blog.category === category;

    const matchSearch =
      blog.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <BlogContext.Provider
      value={{
        backendUrl,
        blogs: filteredBlogs,
        search,
        setSearch,
        category,
        setCategory,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export default BlogProvider;