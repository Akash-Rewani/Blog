import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-orange-50 mt-20">
            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold mb-4">YourBlog</h2>
                    <p className="text-sm leading-relaxed">
                        Sharing knowledge, ideas, and inspiration through thoughtful articles
                        and stories. Stay curious.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
                        <li><Link to="/blogs" className="hover:text-orange-400">Blogs</Link></li>
                        <li><Link to="/about" className="hover:text-orange-400">About</Link></li>
                        <li><Link to="/contact" className="hover:text-orange-400">Contact</Link></li>
                    </ul>
                </div>

                {/* Categories */}
                <div>
                    <h3 className="font-semibold mb-4">Categories</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-orange-400 cursor-pointer">Technology</li>
                        <li className="hover:text-orange-400 cursor-pointer">Lifestyle</li>
                        <li className="hover:text-orange-400 cursor-pointer">Travel</li>
                        <li className="hover:text-orange-400 cursor-pointer">Business</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="font-semibold mb-4">Newsletter</h3>
                    <p className="text-sm mb-4">
                        Get the latest articles delivered straight to your inbox.
                    </p>
                    <div className="flex border-orange-400 border">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="w-full px-3 py-2 rounded-l-md text-gray-900 focus:outline-none"
                        />
                        <button className="bg-orange-500 px-4 py-2  text-white font-medium hover:bg-orange-600">
                            Join
                        </button>
                    </div>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-orange-300 text-center py-4 text-sm text-gray-500">
                © {new Date().getFullYear()} YourBlog. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
