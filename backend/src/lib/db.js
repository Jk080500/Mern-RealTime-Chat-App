import mongoose from "mongoose";

export const connectDB = async () => {

    const uri = process.env.MONGODB_URI;
    try{
        const dbconn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${dbconn.connection.host}`);
    }catch(error){
        console.log(`MongoDB Connection Error: ${error}`);
    }

};