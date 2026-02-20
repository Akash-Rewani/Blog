import express from "express";
import dotenv from 'dotenv/config'
import { dbConnect } from "./src/config/dbConnect.js";
import userRoute from "./src/routes/userRoute.js";
import blogRoute from "./src/routes/blogRoute.js";
import connectCloudinary from "./src/config/cloudinary.js";
import cors from "cors";

const app = express();

const port = process.env.PORT || 8001;
dbConnect()
await connectCloudinary()


app.use(cors());


app.use(express.json());

app.use('/user', userRoute)
app.use('/blog', blogRoute)

app.listen(port, () => {
    console.log(`Server Is Running At-${port}`);
})