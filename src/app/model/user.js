import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "email already exist"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      unique: [true, "password already exist"],
    },
  },
  { timestamps: true }
);
const User = models.User || model("User", UserSchema);
export default User;
