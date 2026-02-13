import { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "User name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 4,
      // maxlength: 64,
      trim: true,
    },
    state: {
      type: String,
      enum: ["ACTIVE", "DELETED", "DISABLED", "SUSPENDED"],
      default: "ACTIVE",
    },
   role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    strict: "throw",
    timestamps: true,
  }
);

const User = model("User", UserSchema);
export default User;
