import mongoose from 'mongoose'

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME;

const connectDB = async () => {
  try {
    await mongoose.connect(`${MONGO_URL}/${DB_NAME}`);
    console.log('Database connection successful ✅');
  } catch (err) {
    console.error('Database connection failed ❌ =>', err);
    process.exit(1);
  }
};

export default connectDB;