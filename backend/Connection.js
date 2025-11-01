import mongoose from "mongoose";

export default async function Connection() {
  const db=await mongoose.connect("mongodb://127.0.0.1:27017/newdb")
  console.log("db connected");
  return db
  
}