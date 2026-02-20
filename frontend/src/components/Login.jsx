// import axios from "axios"
// import React, { useState } from "react"

// const Login = ({ onClose }) => {
//     const [isLogin, setIsLogin] = useState(true)

//     const [userName, setUserName] = useState('')
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const register = async () => {
//         try {

//         } catch (error) {

//         }
//     }

//     return (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
//             <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 relative animate-fadeIn">

//                 {/* Close Button */}
//                 <button
//                     onClick={onClose}
//                     className="absolute top-3 right-4 text-gray-400 hover:text-black text-xl cursor-pointer"
//                 >
//                     ✕
//                 </button>

//                 <h2 className="text-3xl font-bold text-center mb-2">
//                     {isLogin ? "Welcome Back" : "Create Account"}
//                 </h2>

//                 <p className="text-center text-orange-400 mb-6">
//                     {isLogin ? "Login to continue" : "Start your blogging journey"}
//                 </p>

//                 <form onSubmit={register} className="space-y-4">
//                     {!isLogin && (
//                         <input
//                             type="text"
//                             value={userName}
//                             onChange={(e) => setUserName(e.target.value)}
//                             name="username"
//                             placeholder="Full Name"
//                             className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
//                             required
//                         />
//                     )}

//                     <input
//                         type="email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         name="email"
//                         placeholder="Email Address"
//                         className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
//                         required
//                     />

//                     <input
//                         type="password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         name="password"
//                         placeholder="Password"
//                         className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
//                         required
//                     />

//                     <button className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold transition cursor-pointer">
//                         {isLogin ? "Login" : "Register"}
//                     </button>
//                 </form>

//                 <p className="text-center text-sm text-gray-600 mt-6">
//                     {isLogin ? "Don't have an account?" : "Already have an account?"}
//                     <span
//                         onClick={() => setIsLogin(!isLogin)}
//                         className="text-orange-500 font-semibold cursor-pointer ml-1"
//                     >
//                         {isLogin ? "Register" : "Login"}
//                     </span>
//                 </p>
//             </div>
//         </div>
//     )
// }

// export default Login



import axios from "axios"
import React, { useContext, useState } from "react"
import { toast } from "react-toastify"
import { BlogContext } from "../context/BlogContext"

const Login = ({ onClose }) => {
    const { backendUrl } = useContext(BlogContext)

    const [isLogin, setIsLogin] = useState(true)

    const [username, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const register = async (e) => {
        e.preventDefault()

        try {
            const { data } = await axios.post(
                `${backendUrl}/user/register`,
                { username, email, password }
            )

            toast.success(data.message)

            if (data.success) {
                setIsLogin(true)
                setUserName('')
                setEmail('')
                setPassword('')
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed")
        }
    }


    const login = async (e) => {
        e.preventDefault()

        try {
            const { data } = await axios.post(
                `${backendUrl}/user/login`,
                { email, password }
            )

            toast.success(data.message)

            if (data.success) {
                localStorage.setItem("accessToken", data.accessToken)

                setEmail('')
                setPassword('')

                onClose()
            }

        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed")
        }
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 relative animate-fadeIn">

                <button
                    onClick={onClose}
                    className="absolute top-3 right-4 text-gray-400 hover:text-black text-xl cursor-pointer"
                >
                    ✕
                </button>

                <h2 className="text-3xl font-bold text-center mb-2">
                    {isLogin ? "Welcome Back" : "Create Account"}
                </h2>

                <p className="text-center text-orange-400 mb-6">
                    {isLogin ? "Login to continue" : "Start your blogging journey"}
                </p>


                <form onSubmit={isLogin ? login : register} className="space-y-4">

                    {!isLogin && (
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUserName(e.target.value)}
                            name="username"
                            placeholder="Full Name"
                            className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
                            required
                        />
                    )}

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        name="email"
                        placeholder="Email Address"
                        className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
                        required
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        name="password"
                        placeholder="Password"
                        className="w-full bg-[#E8F0FE] p-3 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
                        required
                    />

                    <button className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold transition cursor-pointer">
                        {isLogin ? "Login" : "Register"}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <span
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-orange-500 font-semibold cursor-pointer ml-1"
                    >
                        {isLogin ? "Register" : "Login"}
                    </span>
                </p>

            </div>
        </div>
    )
}

export default Login
