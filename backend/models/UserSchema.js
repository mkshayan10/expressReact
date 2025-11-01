import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  salary: { type: Number, required: true },
  pass: { type: String, required: true },
}, { collection: "employees" });

export default mongoose.models.Employees || mongoose.model("Employees", UserSchema);
