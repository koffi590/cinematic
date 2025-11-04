import connectDb from "@/app/lib/dbConnect";
import Movie from "@/app/lib/models/Movies";
import { NextResponse } from "next/server";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDb();
    const { id } = await context.params;

    const deleted = await Movie.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ message: "Film introuvable" }, { status: 404 });
    }

    return NextResponse.json({ message: "Film supprimé avec succès" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}