/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Clock, ArrowRight, Eye } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  onSelect: (post: BlogPost) => void;
  onLike: (postId: string, e: React.MouseEvent) => void;
  liked: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  onSelect,
  onLike,
  liked,
}) => {
  const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    'Brand Story': { bg: 'bg-[#F3EFE9]', text: 'text-[#6C5F4C]', border: 'border-[#E3DEC6]' },
    'Hobby Curation': { bg: 'bg-[#EBF1EC]', text: 'text-[#2C4A3E]', border: 'border-[#CBDDD1]' },
    'Solo-log': { bg: 'bg-[#FAF0EC]', text: 'text-[#A05C42]', border: 'border-[#F2D7CD]' },
    'News & Insight': { bg: 'bg-[#ECEFF3]', text: 'text-[#3E5569]', border: 'border-[#CBD4DE]' },
  };

  const colors = categoryColors[post.category] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' };

  return (
    <article
      id={`blog-card-${post.id}`}
      onClick={() => onSelect(post)}
      className="group flex flex-col bg-[#FAF9F6] border border-[#EAE6DF] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-brand/20 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 h-full"
    >
      {/* Article Cover Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        <img
          src={post.imageUrl}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Category Tag Overlay */}
        <span className={`absolute top-4 left-4 text-[10px] tracking-wider font-semibold uppercase px-2.5 py-1 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
          {post.category}
        </span>
        
        {/* Subtle Read Time Overlay */}
        <span className="absolute bottom-4 right-4 flex items-center gap-1 text-[10px] bg-black/45 backdrop-blur-xs text-white px-2 py-0.5 rounded-sm font-light font-mono">
          <Clock className="w-2.5 h-2.5" />
          {post.readTime}
        </span>
      </div>

      {/* Article Content Area */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 space-y-4">
        
        {/* Title and Subtitle */}
        <div className="space-y-1.5 flex-1">
          <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug text-brand-dark group-hover:text-brand transition-colors duration-200 line-clamp-2">
            {post.title}
          </h3>
          <p className="font-sans text-xs text-gray-500 font-medium tracking-tight line-clamp-1">
            {post.subtitle}
          </p>
          <p className="font-sans text-xs text-gray-400 line-clamp-2 leading-relaxed pt-1.5 font-light">
            {post.summary}
          </p>
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-gray-500 bg-[#FAF9F6] border border-[#EAE6DF] px-2 py-0.5 rounded-full font-light hover:border-gray-400 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Card Footer: Metadata (Likes, Views, Author) */}
        <div className="flex items-center justify-between pt-4 border-t border-[#EAE6DF]/60 text-[11px] text-gray-500 font-sans">
          
          <div className="flex items-center gap-2">
            <span className="font-semibold text-brand-dark">{post.author}</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-400 font-light font-mono">{post.date}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* View Counter */}
            <span className="flex items-center gap-0.5 text-gray-400 font-mono">
              <Eye className="w-3.5 h-3.5" />
              {post.views}
            </span>
            {/* Like Interactive Button */}
            <button
              id={`like-btn-card-${post.id}`}
              onClick={(e) => onLike(post.id, e)}
              className={`flex items-center gap-1 transition-all py-1 px-2 rounded-full cursor-pointer hover:bg-gray-100 ${
                liked ? 'text-brand-accent font-semibold scale-110' : 'text-gray-400 hover:text-brand-accent'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 fill-current ${liked ? 'text-brand-accent' : 'text-transparent'}`} />
              <span className="font-mono">{post.likes}</span>
            </button>
          </div>

        </div>

      </div>
    </article>
  );
};
