import Comment from "../../../lib/models/Comment";
import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    await connectDb();
    const resolvedParams = await params;
    const id = resolvedParams.id;
    
    const comment = await Comment.findById(id)
      .populate('user', 'username');
    
    if (!comment) {
      return NextResponse.json(
        { success: false, message: "Comment not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: comment }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDb();
    const resolvedParams = await params;
    const id = resolvedParams.id;
    const { text, userId } = await request.json();
    
    const comment = await Comment.findById(id);
    
    if (!comment) {
      return NextResponse.json(
        { success: false, message: "Comment not found" },
        { status: 404 }
      );
    }
    
    if (comment.user.toString() !== userId) {
      return NextResponse.json(
        { success: false, message: "Not authorized to edit this comment" },
        { status: 403 }
      );
    }
    
    comment.text = text;
    await comment.save();
    
    const updatedComment = await Comment.findById(id)
      .populate('user', 'username');
    
    return NextResponse.json(
      { success: true, data: updatedComment, message: "Comment updated" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDb();
    const resolvedParams = await params;
    const id = resolvedParams.id;
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    const comment = await Comment.findById(id);
    
    if (!comment) {
      return NextResponse.json(
        { success: false, message: "Comment not found" },
        { status: 404 }
      );
    }
    
    if (userId && comment.user.toString() !== userId) {
      return NextResponse.json(
        { success: false, message: "Not authorized to delete this comment" },
        { status: 403 }
      );
    }
    
    await Comment.findByIdAndDelete(id);
    
    return NextResponse.json(
      { success: true, message: "Comment deleted" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}