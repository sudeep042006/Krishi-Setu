import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[Error] Database Connection Failed: ${error.message}`);
        process.exit(1);
    }
};


// Allow standalone execution for debugging
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    connectDB();
}

export default connectDB;