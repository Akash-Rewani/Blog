import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BlogContext } from "../context/BlogContext";

const EmailVerify = () => {
    const {backendUrl} = useContext(BlogContext)
    const { token } = useParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState("verifying");

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const { data } = await axios.get(
                    `${backendUrl}/user/verify/${token}`
                );

                if (data.success) {
                    setStatus("success");

                    setTimeout(() => {
                        navigate("/");
                    }, 2000);
                }

            } catch (error) {
                setStatus("error");
            }
        };

        if (token) {
            verifyEmail();
        }
    }, [token, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-white shadow-sm shadow-orange-500 rounded-2xl p-10 text-center max-w-md w-full">

                {status === "verifying" && (
                    <>
                        <div className="animate-spin rounded-full h-14 w-14 border-4 border-orange-400 border-t-transparent mx-auto mb-6"></div>
                        <h2 className="text-2xl font-semibold">Verifying Email...</h2>
                        <p className="text-gray-500 mt-2">
                            Please wait while we verify your account.
                        </p>
                    </>
                )}

                {status === "success" && (
                    <>
                        <div className="text-green-500 text-5xl mb-4">✔</div>
                        <h2 className="text-2xl font-semibold">
                            Email Verified Successfully!
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Redirecting you to homepage...
                        </p>
                    </>
                )}

                {status === "error" && (
                    <>
                        <div className="text-red-500 text-5xl mb-4">✖</div>
                        <h2 className="text-2xl font-semibold">
                            Verification Failed
                        </h2>
                        <p className="text-gray-500 mt-2">
                            The token is invalid or expired.
                        </p>
                        <button
                            onClick={() => navigate("/")}
                            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg"
                        >
                            Go Home
                        </button>
                    </>
                )}

            </div>
        </div>
    );
};

export default EmailVerify;
