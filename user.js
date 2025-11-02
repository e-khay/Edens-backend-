import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    verified: { type: Boolean, default: false },
    profilePic: { type: String, default: "" },
    coverPhoto: { type: String, default: "" },
    bio: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);