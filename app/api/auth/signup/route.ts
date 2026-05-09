import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import { User } from "@/models/User";

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    await dbConnect();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 409 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Determine role (auto-assign admin if it's the admin email)
    const assignedRole = email === "admin@unique.edu" ? "admin" : (role || "user");

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: assignedRole,
    });

    return NextResponse.json(
      { message: "User created successfully", user: { id: newUser._id, name, email, role: newUser.role } },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Sign up error:", error);
    return NextResponse.json(
      { message: error.message || "An error occurred during sign up" },
      { status: 500 }
    );
  }
}
