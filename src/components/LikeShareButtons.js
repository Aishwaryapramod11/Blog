'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Share2, CheckCircle2 } from 'lucide-react';

export default function LikeShareButtons({ postId }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const savedLiked = localStorage.getItem(`like-${postId}`) === 'true';
    let baseLikes = 0;
    if (postId) {
      baseLikes = Array.from(postId).reduce((acc, char) => acc + char.charCodeAt(0), 0) % 75 + 12;
    }
    const delay = setTimeout(() => {
      setLiked(savedLiked);
      setLikeCount(baseLikes + (savedLiked ? 1 : 0));
    }, 0);
    return () => clearTimeout(delay);
  }, [postId]);

  const handleLike = () => {
    const nextLiked = !liked;
    setLiked(nextLiked);
    localStorage.setItem(`like-${postId}`, nextLiked.toString());
    setLikeCount(prev => nextLiked ? prev + 1 : prev - 1);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
        .then(() => {
          setShowToast(true);
          setTimeout(() => {
            setShowToast(false);
          }, 2500);
        })
        .catch(err => {
          console.error('Failed to copy: ', err);
        });
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-6">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition-all duration-300 cursor-pointer ${
            liked
              ? 'border-rose-100 bg-rose-50/50 text-rose-600 dark:border-rose-950/30 dark:bg-rose-950/20 dark:text-rose-400'
              : 'border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-rose-900/50 dark:hover:text-rose-400'
          }`}
          aria-label={liked ? 'Unlike this post' : 'Like this post'}
        >
          <Heart size={18} className={`transition-transform duration-300 ${liked ? 'fill-rose-500 text-rose-500 scale-110' : 'hover:scale-110'}`} />
          <span>{likeCount} {likeCount === 1 ? 'Like' : 'Likes'}</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-900/50 dark:hover:text-indigo-400 transition-all duration-300 cursor-pointer"
          aria-label="Share this post"
        >
          <Share2 size={18} className="transition-transform duration-300 hover:scale-110" />
          <span>Share Article</span>
        </button>
      </div>

      {/* Copy Toast Notification */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-950/90 backdrop-blur-md px-4 py-3 text-sm font-semibold text-white shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-300 dark:bg-slate-50 dark:text-slate-950 border border-slate-850/50 dark:border-slate-200/10">
          <CheckCircle2 size={18} className="text-emerald-500 animate-bounce" />
          <span>Link copied to clipboard!</span>
        </div>
      )}
    </div>
  );
}
