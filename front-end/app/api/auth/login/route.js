import connectDb from '../../../lib/dbConnect';
import User from '../../../lib/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
// api for login
export async function POST(req) {
  await connectDb();
  const { email, password, role } = await req.json();


  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 }); // if email and password are empty
  }

  const user = await User.findOne({ email });// check if user is already resgistered in the DB

  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 }); // if not
  }

  const passwordMatch = await bcrypt.compare(password, user.password); // compare the entering password with which is in the DB
  if (!passwordMatch) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const response = NextResponse.json({ message: 'Login successful', user: { id: user._id, email: user.email, role: user.role } });
  // Set a cookie with user's ID
  response.cookies.set('token', user._id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24, // 1 day
  });

  // Set a cookie with user's role
  response.cookies.set('role', user.role, {
  httpOnly: false, // Not httpOnly so it can be accessed in JS if necessary
  secure: process.env.NODE_ENV === 'production', // Ensure secure flag is set in production
  path: '/',
  maxAge: 60 * 60 * 24, // 1 day
});

  // localStorage.setItem("id", response.cookies.value)
  // console.log(response.cookies.value)
  return response;
}