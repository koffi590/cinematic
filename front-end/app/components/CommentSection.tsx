'use client';

import { useState, useEffect } from 'react';
import { FaUserCircle, FaTrash } from 'react-icons/fa';

interface Comment {
  _id: string;
  text: string;
  user: {
    username: string;
  };
  movieId: string;
  createdAt: string;
}

export default function CommentSection({ movieId }: { movieId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    fetchComments();
    checkUserLogin();
  }, [movieId]);

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/comments?movieId=${movieId}`);
      const data = await response.json();
      
      if (data.success) {
        setComments(data.data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkUserLogin = async () => {
    try {
      const response = await fetch('/api/cookie');
      const data = await response.json();
      
      if (data.loggedIn) {
        setUserId(data.userId);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId) {
      alert('Please log in to comment');
      return;
    }
    
    if (!newComment.trim()) {
      alert('Please write a comment');
      return;
    }

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: newComment,
          userId: userId,
          movieId: parseInt(movieId)
        }),
      });

      const data = await response.json();

      if (data.success) {
        setComments([data.data, ...comments]);
        setNewComment('');
        alert('Comment added!');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding comment');
    }
  };

  const deleteComment = async (commentId: string) => {
    if (!confirm('Delete this comment?')) {
      return;
    }

    try {
      const response = await fetch(`/api/comments/${commentId}?userId=${userId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        setComments(comments.filter(comment => comment._id !== commentId));
        alert('Comment deleted!');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
        <h2 className="text-2xl font-bold text-light mb-4">Comments</h2>
        <p className="text-muted text-center py-4">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
      <h2 className="text-2xl font-bold text-light mb-4">Comments</h2>

      {userId ? (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-primary rounded-lg border border-muted">
          <h3 className="text-lg font-semibold text-light mb-3">Add a comment</h3>
          
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="What do you think about this movie?"
            className="w-full px-3 py-2 bg-secondary border border-muted rounded-lg text-light"
            rows={3}
          />
          
          <button
            type="submit"
            className="mt-3 bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90"
          >
            Post Comment
          </button>
        </form>
      ) : (
        <div className="mb-6 p-4 bg-primary rounded-lg border border-muted text-center">
          <p className="text-muted mb-3">Please log in to comment</p>
          <a 
            href="/auth/login"
            className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-opacity-90"
          >
            Log In
          </a>
        </div>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-muted text-center py-4">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="bg-primary rounded-lg p-4 border border-muted">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <FaUserCircle className="text-gold text-2xl" />
                  <div>
                    <h4 className="text-light font-semibold">{comment.user.username}</h4>
                    <span className="text-muted text-sm">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {userId && (
                  <button 
                    onClick={() => deleteComment(comment._id)}
                    className="text-muted hover:text-accent"
                  >
                    <FaTrash />
                  </button>
                )}
              </div>

              <p className="text-light">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}