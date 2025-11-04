import Rating from "../../lib/models/Rating";
import connectDb from "../../lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await connectDb();
        
        const { searchParams } = new URL(request.url);
        const movieId = searchParams.get('movieId');
        const userId = searchParams.get('userId');
        
        if (!movieId) {
            return NextResponse.json(
                { success: false, message: "Movie ID required" },
                { status: 400 }
            );
        }
        
        const ratings = await Rating.find({ movieId: parseInt(movieId) });
        
        let averageRating = 0;
        let userRating = null;
        
        if (ratings.length > 0) {
            const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
            averageRating = sum / ratings.length;
            
            if (userId) {
                const userRatingDoc = ratings.find(r => r.user.toString() === userId);
                userRating = userRatingDoc ? userRatingDoc.rating : null;
            }
        }
        
        return NextResponse.json({ 
            success: true, 
            data: {
                averageRating: averageRating.toFixed(1),
                totalRatings: ratings.length,
                userRating: userRating
            }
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
        
        const { userId, movieId, rating } = await request.json();
        
        if (!userId || !movieId || !rating) {
            return NextResponse.json(
                { success: false, message: "User ID, Movie ID and rating required" },
                { status: 400 }
            );
        }
        
        if (rating < 1 || rating > 5) {
            return NextResponse.json(
                { success: false, message: "Rating must be between 1 and 5" },
                { status: 400 }
            );
        }
        
        const existingRating = await Rating.findOne({ 
            user: userId, 
            movieId: parseInt(movieId) 
        });
        
        if (existingRating) {
            existingRating.rating = rating;
            await existingRating.save();
        } else {
            await Rating.create({
                rating,
                user: userId,
                movieId: parseInt(movieId)
            });
        }
        
        return NextResponse.json(
            { success: true, message: "Rating saved" },
            { status: 200 }
        );
        
    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}