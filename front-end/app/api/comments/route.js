import Comment from "../../lib/models/Comment";
import connectDb from "../../lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await connectDb();
        
        const { searchParams } = new URL(request.url);
        const movieId = searchParams.get('movieId');
        
        let comments;
        if (movieId) {
            comments = await Comment.find({ movieId: parseInt(movieId) })
                .populate('user', 'username')
                .sort({ createdAt: -1 });
        } else {
            comments = await Comment.find()
                .populate('user', 'username')
                .sort({ createdAt: -1 });
        }
        
        return NextResponse.json({ success: true, data: comments }, { status: 200 });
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
        
        const { text, userId, movieId } = await request.json();
        
        if (!text || !userId || !movieId) {
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }
        
        const newComment = await Comment.create({
            text,
            user: userId,
            movieId: parseInt(movieId)
        });
        
        const populatedComment = await Comment.findById(newComment._id)
            .populate('user', 'username');
        
        return NextResponse.json(
            { success: true, data: populatedComment, message: "Comment created successfully" },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}