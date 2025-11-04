import connectDb from "@/app/lib/dbConnect";
import User from "@/app/lib/models/User";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();

    const count = await User.countDocuments();

    return NextResponse.json({
      success: true,
      totalUsers: count,
    });
  } catch (error) {
    console.error("Erreur lors du comptage des utilisateurs:", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}