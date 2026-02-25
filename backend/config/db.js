import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.LOCAL_MONGO_DB_URI);
    console.log("Connected mongoDB");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;
