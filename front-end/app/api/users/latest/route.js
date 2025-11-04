import connectDb from "@/app/lib/dbConnect";
import User from "@/app/lib/models/User";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();

    const latestUser = await User.findOne()
      .sort({ createdAt: -1 })
      .select('username createdAt')
      .exec();

    return NextResponse.json({
      success: true,
      latestUser: latestUser ? {
        username: latestUser.username,
        createdAt: latestUser.createdAt
      } : null,
    });
  } catch (error) {
    console.error("Error retrieving last user:", error);
    return NextResponse.json(
      { success: false, message: "Error" },
      { status: 500 }
    );
  }
}