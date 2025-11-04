import connectDb from "@/app/lib/dbConnect";
import Movie from "@/app/lib/models/Movies";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();

    const count = await Movie.countDocuments();

    return NextResponse.json({
      success: true,
      totalMovies: count,
    });
  } catch (error) {
    console.error("Erreur lors du comptage des films:", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}