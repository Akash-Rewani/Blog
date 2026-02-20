import React, { useState, useEffect } from "react";
import Login from "./Login";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const [showLogin, setShowLogin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        setIsLoggedIn(token);
    }, []);


    return (
        <>
            <div className="flex items-center justify-between py-3 px-2 sm:px-20 border-b border-orange-200">

                {/* Logo */}
                <div
                    onClick={() => navigate("/")}
                    className="flex items-center gap-1 cursor-pointer"
                >
                    <h3 className="h3 text-3xl text-[#25343F] font-semibold">Blog</h3>
                    <p className="h3 w-8 h-8 flex items-center justify-center rounded-r-full bg-orange-400 font-semibold text-white text-4xl">
                        D
                    </p>
                </div>

                {/* Right Button */}
                <div>
                    {!isLoggedIn ? (
                        <button
                            onClick={() => setShowLogin(true)}
                            className="px-10 py-2 cursor-pointer bg-orange-400 text-white rounded-full hover:bg-orange-500 active:scale-95 transition duration-200"
                        >
                            Login
                        </button>
                    ) : (
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="px-10 py-2 cursor-pointer bg-orange-400 text-white rounded-full hover:bg-orange-500 active:scale-95 transition duration-200"
                        >
                            Dashboard
                        </button>
                    )}
                </div>
            </div>

            {showLogin && <Login onClose={() => setShowLogin(false)} />}
        </>
    );
};

export default Navbar;
