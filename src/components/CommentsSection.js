'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';

const MOCK_COMMENTS_BY_POST = {
  'nextjs-15-future-server-components': [
    {
      id: 'c1',
      name: 'Toby Miller',
      role: 'Frontend Dev',
      content: 'React Server Components are a total game-changer. I saw our JS bundle drop by 45% after migrating! Great summary.',
      date: 'June 25, 2026',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
    },
    {
      id: 'c2',
      name: 'Elena Rostova',
      role: 'Tech Lead',
      content: 'Server actions simplify forms so much. Thanks for the detailed look, Aishwarya! Will share this with my team.',
      date: 'June 25, 2026',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100'
    }
  ],
  'mastering-tailwind-css-beyond-basics': [
    {
      id: 'c1',
      name: 'Devon Lane',
      role: 'UI Designer',
      content: 'Glassmorphic effects look amazing with backdrop-blur. Tailwind makes custom grids so easy to set up.',
      date: 'June 23, 2026',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100'
    },
    {
      id: 'c2',
      name: 'Mia Wong',
      role: 'Software Engineer',
      content: 'Tailwind v4 is fantastic. The inline theme declaration really simplifies styling token configurations.',
      date: 'June 23, 2026',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    }
  ],
  'productivity-stack-modern-web-developers': [
    {
      id: 'c1',
      name: 'Alex Johnson',
      role: 'DevOps Engineer',
      content: 'Console Ninja is indeed amazing. It saves so much context-switching back and forth to the browser.',
      date: 'June 21, 2026',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'
    }
  ],
  'navigating-first-developer-job-interview': [
    {
      id: 'c1',
      name: 'Cody Fisher',
      role: 'Junior Web Dev',
      content: 'Needed this context! STAR stories are tough to draft, but taking the time to structure them makes a world of difference.',
      date: 'June 18, 2026',
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100'
    }
  ]
};

const DEFAULT_MOCK_COMMENTS = [
  {
    id: 'd1',
    name: 'Jane Doe',
    role: 'Full Stack Engineer',
    content: 'Very insightful article. Clean implementation and easy to follow concepts!',
    date: 'June 15, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
  }
];

export default function CommentsSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    const savedComments = localStorage.getItem(`comments-${postId}`);
    let commentsList = [];
    if (savedComments) {
      try {
        commentsList = JSON.parse(savedComments);
      } catch (e) {
        console.error(e);
      }
    } else {
      commentsList = MOCK_COMMENTS_BY_POST[postId] || DEFAULT_MOCK_COMMENTS;
      try {
        localStorage.setItem(`comments-${postId}`, JSON.stringify(commentsList));
      } catch (e) {
        console.error(e);
      }
    }
    const delay = setTimeout(() => {
      setComments(commentsList);
    }, 0);
    return () => clearTimeout(delay);
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;

    const newComment = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Reader',
      content: commentText.trim(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      // Simple avatar placeholder or custom icon usage
      avatar: null,
    };

    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`comments-${postId}`, JSON.stringify(updatedComments));

    // Clear form
    setName('');
    setCommentText('');
    setRole('');
  };

  return (
    <section className="mt-16 border-t border-gray-100 pt-12 dark:border-slate-800/80">
      <div className="flex items-center gap-2 mb-8">
        <MessageSquare size={20} className="text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
          Discussion ({comments.length})
        </h2>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">Add your thoughts</h3>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-4">
          <div>
            <label htmlFor="commenter-name" className="sr-only">Your Name</label>
            <input
              id="commenter-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name *"
              className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label htmlFor="commenter-role" className="sr-only">Your Role (optional)</label>
            <input
              id="commenter-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role (e.g., Engineer) - optional"
              className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="comment-textarea" className="sr-only">Comment Content</label>
          <textarea
            id="comment-textarea"
            required
            rows={4}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write your comment here... *"
            className="w-full rounded-xl border border-gray-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-slate-900"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-indigo-500 cursor-pointer transition-all duration-300 dark:bg-indigo-600 dark:hover:bg-indigo-700"
          >
            <Send size={14} />
            <span>Post Comment</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">Be the first to share your thoughts!</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="flex gap-4 p-5 rounded-2xl border border-slate-100 bg-white/40 dark:border-slate-850/80 dark:bg-slate-900/20"
            >
              {/* User Avatar */}
              <div className="flex-shrink-0">
                {comment.avatar ? (
                  <img
                    src={comment.avatar}
                    alt={comment.name}
                    className="h-10 w-10 rounded-full object-cover border border-gray-100 dark:border-slate-800"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30">
                    <User size={18} />
                  </div>
                )}
              </div>

              {/* Comment Content */}
              <div className="flex-1 text-left leading-snug">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 mb-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{comment.name}</span>
                    <span className="text-[10px] rounded-md bg-slate-50 px-1.5 py-0.5 font-semibold text-slate-400 dark:bg-slate-850 dark:text-slate-500 uppercase tracking-wider">
                      {comment.role}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {comment.date}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-650 dark:text-slate-305">
                  {comment.content}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
