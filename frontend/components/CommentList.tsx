'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';

interface Comment {
  id: string;
  content: string;
  spoiler: boolean;
  likes: number;
  user: {
    id: string;
    username: string;
    avatar: string | null;
  };
  replies: {
    id: string;
    content: string;
    user: { username: string; avatar: string | null };
    createdAt: string;
  }[];
  createdAt: string;
}

interface CommentListProps {
  episodeId: string;
}

export default function CommentList({ episodeId }: CommentListProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!episodeId) {
      setLoading(false);
      return;
    }

    async function fetchComments() {
      try {
        const res = await apiClient.get(`/social/comments/${episodeId}`);
        if (res.data) {
          setComments(res.data as Comment[]);
        }
      } catch {
        // Yorumlar yuklenemedi
      } finally {
        setLoading(false);
      }
    }
    fetchComments();
  }, [episodeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const res = await apiClient.post('/social/comment', {
        episodeId,
        content: newComment,
        spoiler: false,
      });
      if (res.data) {
        setComments([res.data as Comment, ...comments]);
        setNewComment('');
      }
    } catch {
      // Yorum gonderilemedi
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'az once';
    if (minutes < 60) return `${minutes} dakika once`;
    if (hours < 24) return `${hours} saat once`;
    if (days < 7) return `${days} gun once`;
    return date.toLocaleDateString('tr-TR');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse flex gap-3">
            <div className="w-8 h-8 bg-secondary rounded-full" />
            <div className="flex-1">
              <div className="h-3 bg-secondary rounded w-24 mb-2" />
              <div className="h-3 bg-secondary rounded w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Yorum Yazma Formu */}
      <form onSubmit={handleSubmit} className="mb-6">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Yorumunuzu yazin..."
          className="w-full px-4 py-3 bg-secondary border border-secondary rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors resize-none"
          rows={3}
        />
        <button
          type="submit"
          disabled={submitting || !newComment.trim()}
          className="mt-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? 'Gonderiliyor...' : 'Yorum Yap'}
        </button>
      </form>

      {/* Yorum Listesi */}
      {comments.length === 0 ? (
        <p className="text-slate-500 text-center py-4">Henuz yorum yapilmamis. Ilk yorumu siz yapin!</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-xs flex-shrink-0">
                {comment.user.avatar ? (
                  <img src={comment.user.avatar} alt="" className="w-full h-full rounded-full" />
                ) : (
                  comment.user.username[0].toUpperCase()
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-accent">@{comment.user.username}</span>
                  <span className="text-xs text-slate-500">{formatDate(comment.createdAt)}</span>
                </div>
                {comment.spoiler ? (
                  <details className="cursor-pointer">
                    <summary className="text-yellow-500 text-sm">Spoiler - gormek icin tikla</summary>
                    <p className="text-slate-300 text-sm mt-1">{comment.content}</p>
                  </details>
                ) : (
                  <p className="text-slate-300 text-sm">{comment.content}</p>
                )}

                {/* Yanitlar */}
                {comment.replies.length > 0 && (
                  <div className="mt-2 ml-4 space-y-2 border-l-2 border-secondary pl-3">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="text-sm">
                        <span className="text-accent">@{reply.user.username}</span>
                        <span className="text-slate-400 ml-2">{reply.content}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
