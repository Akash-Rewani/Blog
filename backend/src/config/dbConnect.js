import mongoose from "mongoose";

export async function dbConnect() {
    try {
        await mongoose.connect(process.env.URL);
        console.log(`Database Connected Successfully`);

    }
    catch (error) {
        console.log(`Mongodb Not Connected:${error}`);
    }
} 