import mongoose, { mongo } from "mongoose";

const dbconnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("connection successful");
    });

    connection.on("error", (err) => {
      console.error(err);
      process.exit();
    });
  } catch (error) {
    console.error(error);
  }
};

export default dbconnect;
