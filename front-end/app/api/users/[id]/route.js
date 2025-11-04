import bcrypt from "bcryptjs";
import connectDb from "../../../lib/dbConnect";
import User from "../../../lib/models/User";
import { NextResponse } from "next/server";
// Get one user logic
export async function GET(request, { params }) {
  try {
    await connectDb();
    const resolveparams = await params;
    const id = resolveparams.id;
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    return NextResponse.json({data: user }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}

// Update user's data logic
export async function PUT(request, { params }) {
  try {
    await connectDb();
    const resolveparams = await params;
    const id = resolveparams.id;
    const body = await request.json();
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    user.username = body.username || user.username;
    user.email = body.email || user.email;
    if (body.password) {
      user.password = await bcrypt.hash(body.password, 10);
    }
    const updatedUser = await user.save();
    console.log(updatedUser);

    return NextResponse.json(
      { message: "User updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating User:", error);
    return NextResponse.json(
      { error: "Failed to update User" },
      { status: 500 }
    );
  }
}

// Update user's role logic
export async function PATCH(request, { params }) {
  try {
    await connectDb();
    const { id } = params; // Get user ID from URL params
    const body = await request.json(); 

    const loggedInUserId = request.cookies.get('token'); // You may need to adjust this depending on your auth system
    const loggedInUserRole = request.cookies.get('role'); // Same for role

    if (id === loggedInUserId) {
      return NextResponse.json({ message: "You cannot update your own role." }, { status: 403 });
    }

    // Ensure that the role to be assigned is valid
    const validRoles = ['user', 'admin'];
    if (!validRoles.includes(body.role)) {
      return NextResponse.json({ message: "Invalid role" }, { status: 400 });
    }

    // Find the user by ID
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Prevent admins from being changed to another admin by non-admin users
    // if (loggedInUserRole !== 'admin' && body.role === 'admin') {
    //   return NextResponse.json({ message: "Only admins can promote users to admin." }, { status: 403 });
    // }

    // Update the user's role
    user.role = body.role || user.role;
    await user.save();

    return NextResponse.json({ message: "User role updated successfully", user }, { status: 200 });
  } catch (error) {
    console.error("Error updating role:", error);
    return NextResponse.json({ error: "Failed to update role" }, { status: 500 });
  }
}

// Delete one user logic
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await connectDb();
    await User.findByIdAndDelete(id);
    return NextResponse.json({ message: "User deleted" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting User:", error);
    return NextResponse.json(
      { error: "Failed to delete User" },
      { status: 500 }
    );
  }
}
