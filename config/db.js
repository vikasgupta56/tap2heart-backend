import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to mongoDB database ${conn.connection.host}`)

    } catch (error) {
        console.log(`Error in moongoDB ${error}`)
    }
}

export default connectDB;