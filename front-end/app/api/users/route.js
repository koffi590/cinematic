import User from "../../lib/models/User";
import connectDb from "../../lib/dbConnect";
import { NextResponse } from "next/server";
// Register API
export async function POST(request) {
  try {
    const { username, email, password, role } = await request.json();
    await connectDb();
    await User.create({ username, email, password, role });
    return NextResponse.json({ message: "User Created" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: `${error}` }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDb();
    const users = await User.find();
    return NextResponse.json({ success: true, data: users }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}



