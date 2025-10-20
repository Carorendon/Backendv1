import mongoose from "mongoose";

export const connectDb = async() =>{
    try {
        const db= await mongoose.connect(`${process.env.MONGO_URI}/${process.env.DATABASE_NAME}`);
        console.log(`database connected to ${db.connection.name}`);
    } catch (error) {
        console.log(`error while connecting to db, ${error.message}`);
    }
}