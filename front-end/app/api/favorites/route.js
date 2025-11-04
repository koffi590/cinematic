import { NextResponse } from "next/server";
import User from "../../lib/models/User";
import connectDb from "../../lib/dbConnect";

export async function GET(request) {
    try {
        await connectDb();

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        
        if (!userId) {
            return NextResponse.json(
                { success: false, message: "User ID required" },
                { status: 400 }
            );
        }

        const user = await User.findById(userId).select('favoris');

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: user.favoris || []
        }, { status: 200 });
        
    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 400 }
        );
    }
}

export async function POST(request) {
    try {
        await connectDb();
        
        const { userId, movieId } = await request.json();
        
        if (!userId || !movieId) {
            return NextResponse.json(
                { success: false, message: "User ID and Movie ID required" },
                { status: 400 }
            );
        }
        
        const user = await User.findById(userId);
        
        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        
        const movieIdNumber = parseInt(movieId);
        
        if (!user.favoris.includes(movieIdNumber)) {
            user.favoris.push(movieIdNumber);
            await user.save();
        }
        
        return NextResponse.json(
            { success: true, message: "Movie added to favorites", data: user.favoris },
            { status: 200 }
        );
        
    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}

export async function DELETE(request) {
    try {
        await connectDb();
        
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const movieId = searchParams.get('movieId');
        
        if (!userId || !movieId) {
            return NextResponse.json(
                { success: false, message: "User ID and Movie ID required" },
                { status: 400 }
            );
        }
        
        const user = await User.findById(userId);
        
        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        
        const movieIdNumber = parseInt(movieId);
        user.favoris = user.favoris.filter(id => id !== movieIdNumber);
        await user.save();
        
        return NextResponse.json(
            { success: true, message: "Movie removed from favorites", data: user.favoris },
            { status: 200 }
        );
        
    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}