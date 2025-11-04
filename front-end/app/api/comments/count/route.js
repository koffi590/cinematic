import connectDb from "../../../lib/dbConnect";
import Comment from "../../../lib/models/Comment";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();

    const count = await Comment.countDocuments();

    return NextResponse.json({
      success: true,
      totalComments: count,
    });
  } catch (error) {
    console.error("Error counting comments:", error);
    return NextResponse.json(
      { success: false, message: "Error" },
      { status: 500 }
    );
  }
}