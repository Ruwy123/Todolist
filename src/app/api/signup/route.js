import { NextResponse } from "next/server";

import connectDB from "@/config/database";
import User from "@/app/model/user";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { email, password, name } = await req.json();

  console.log(email);
  console.log(password);
  connectDB();
  const hashed = await bcrypt.hash(password, 10);
  //if user is already signed up
  const userExist = await User.findOne({ email });
  if (userExist) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const user = await User.create({ email, password: hashed, name });

  return NextResponse.json({ message: "account created", user: user._id });
}
