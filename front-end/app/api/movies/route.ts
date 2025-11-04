import { NextResponse } from "next/server";
import connectDb from "../../lib/dbConnect";
import Movie from "../../lib/models/Movies";


export async function GET() {
  try {
    await connectDb();
    const movies = await Movie.find().sort({ _id: -1 });
    return NextResponse.json(movies);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDb();
    const data = await req.json();

    const exists = await Movie.findOne({ id: data.id });
    if (exists) {
      return NextResponse.json({ message: "Film déjà enregistré" }, { status: 200 });
    }

    const newMovie = await Movie.create(data);
    return NextResponse.json(newMovie, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}