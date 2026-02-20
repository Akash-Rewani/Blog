import nodemailer from "nodemailer";

export const verifyMail = async (token, email) => {
    try {
        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.mailUser,
                pass: process.env.mailPass
            }
        });

        const mailConfiguration = {
            from: process.env.mailUser,
            to: email,
            subject: "Verify Your Email Address",
            text: `Welcome! Please verify your email by clicking the link below:\n\nhttp://localhost:5173/user/verify/${token}\n\nIf you didn’t create an account, you can ignore this email.`
        };

        const info = await transport.sendMail(mailConfiguration);

        console.log("Email sent successfully:", info.response);
    } catch (error) {
        console.error("Email sending failed:", error);
    }
};
