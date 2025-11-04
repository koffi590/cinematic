import { NextResponse } from 'next/server';
// Get the setted cookie
export async function GET(request) {
  const token = request.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ loggedIn: false, userId: null });
  }
  
  return NextResponse.json({ 
    loggedIn: true, 
    userId: token  // Le token contient l'ID de l'utilisateur j'en avais besoin pour les commenataire
  });
}
