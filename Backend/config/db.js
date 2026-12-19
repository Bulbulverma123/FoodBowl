import mongoose from "mongoose"
import { seedSignatureData } from "../utils/seedSignatureData.js"

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("db connected")
        await seedSignatureData()
        console.log("signature menu ready")
    } catch (error) {
        console.error("db connection error:", error.message || error)
    }
}

export default connectDb