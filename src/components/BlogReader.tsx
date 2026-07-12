/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { X, Heart, Share2, Eye, Calendar, User, Clock, Check, ArrowLeft } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogReaderProps {
  post: BlogPost;
  allPosts: BlogPost[];
  onClose: () => void;
  onLike: (postId: string) => void;
  liked: boolean;
  onSelectPost: (post: BlogPost) => void;
}

export const BlogReader: React.FC<BlogReaderProps> = ({
  post,
  allPosts,
  onClose,
  onLike,
  liked,
  onSelectPost,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Calculate reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('reader-scroll-container');
      if (!element) return;
      const totalHeight = element.scrollHeight - element.clientHeight;
      if (totalHeight === 0) return;
      const progress = (element.scrollTop / totalHeight) * 100;
      setScrollProgress(progress);
    };

    const container = document.getElementById('reader-scroll-container');
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [post]);

  // Reset scroll and copy state on post change
  useEffect(() => {
    setCopied(false);
    const container = document.getElementById('reader-scroll-container');
    if (container) {
      container.scrollTop = 0;
    }
  }, [post]);

  // Share link function
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Filter 2 other articles in the same category or overall to recommend
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    'Brand Story': { bg: 'bg-[#F3EFE9]', text: 'text-[#6C5F4C]', border: 'border-[#E3DEC6]' },
    'Hobby Curation': { bg: 'bg-[#EBF1EC]', text: 'text-[#2C4A3E]', border: 'border-[#CBDDD1]' },
    'Solo-log': { bg: 'bg-[#FAF0EC]', text: 'text-[#A05C42]', border: 'border-[#F2D7CD]' },
    'News & Insight': { bg: 'bg-[#ECEFF3]', text: 'text-[#3E5569]', border: 'border-[#CBD4DE]' },
  };

  const colors = categoryColors[post.category] || { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-fade-in">
      {/* Semi-transparent overlay clickable zone to close */}
      <div className="hidden md:block flex-1 cursor-pointer" onClick={onClose} />

      {/* Main Content Pane */}
      <div className="w-full md:max-w-3xl bg-[#FAF9F6] h-full flex flex-col shadow-2xl relative border-l border-[#EAE6DF]">
        
        {/* Reading progress bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-200/55 z-50">
          <div
            className="h-full bg-brand transition-all duration-100"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Header Controls (Sticky) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAE6DF] bg-[#FAF9F6] z-15">
          <button
            id="reader-back-btn"
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>목록으로</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Share link button */}
            <button
              id="reader-share-btn"
              onClick={handleShare}
              className={`p-2 rounded-full border border-[#EAE6DF] hover:bg-gray-100 transition-colors cursor-pointer ${copied ? 'text-brand' : 'text-gray-500'}`}
              title="링크 복사"
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              id="reader-close-btn"
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-brand transition-colors hover:bg-gray-100 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Scrollable Post Body */}
        <div
          id="reader-scroll-container"
          className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-8 scroll-smooth"
        >
          {/* Post Header */}
          <header className="space-y-4">
            <span className={`inline-block text-[10px] tracking-wider font-semibold uppercase px-3 py-1 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
              {post.category}
            </span>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-brand-dark leading-tight">
              {post.title}
            </h1>

            <p className="font-sans text-sm sm:text-base text-brand-medium font-medium text-gray-600 border-l-2 border-brand-accent/60 pl-3 leading-relaxed">
              {post.subtitle}
            </p>

            {/* Author/Date Meta Row */}
            <div className="flex flex-wrap gap-y-2 items-center justify-between pt-4 border-t border-[#EAE6DF] text-xs text-gray-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  <span className="font-semibold text-gray-700">{post.author}</span>
                  {post.role && <span className="text-[10px] text-gray-400 font-light">({post.role})</span>}
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="font-mono">{post.date}</span>
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-gray-400">
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  읽기 {post.readTime}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Eye className="w-3.5 h-3.5" />
                  조회 {post.views}
                </span>
              </div>
            </div>
          </header>

          {/* Large Hero Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xs">
            <img
              src={post.imageUrl}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Core Content Body (Styled with spacious elegant typography) */}
          <article className="font-sans text-sm sm:text-[15px] text-gray-800 leading-relaxed space-y-6">
            {post.content.map((paragraph, index) => {
              // Format Q&A highlighted headers or line breaks in customer interview / curated text
              if (paragraph.startsWith('Q.') || paragraph.startsWith('우리는 문득') || paragraph.includes('기준:')) {
                // Return styled emphasized paragraph or quote block
                return (
                  <div key={index} className="bg-brand-light p-5 rounded-2xl border border-brand/5 my-4">
                    <p className="font-serif text-brand font-semibold leading-relaxed">
                      {paragraph.split('\n\n').map((line, i) => (
                        <span key={i} className="block mb-1">{line}</span>
                      ))}
                    </p>
                  </div>
                );
              }
              
              // Handle structured bullet points or subheadings
              if (/^[0-9]\./.test(paragraph)) {
                return (
                  <div key={index} className="pl-4 border-l-2 border-[#EAE6DF] py-1 my-3 font-medium text-gray-700">
                    <p>{paragraph}</p>
                  </div>
                );
              }

              // Standard styled paragraphs
              return (
                <p key={index} className="leading-relaxed sm:leading-loose text-justify break-all">
                  {paragraph}
                </p>
              );
            })}
          </article>

          {/* Sincerity Signature Banner */}
          <div className="bg-[#FAF9F6] border-2 border-[#EAE6DF] border-dashed p-6 rounded-2xl text-center space-y-2 mt-8">
            <p className="text-xs text-brand font-bold font-serif italic">
              "혼자 보내는 시간의 질이, 당신의 삶의 질을 결정합니다."
            </p>
            <p className="text-[11px] text-gray-400">
              솔로라이프랩은 당신의 홀로 있는 순간이 '성장과 즐거움'으로 차오를 때까지 언제나 정직하게 돕겠습니다.
            </p>
          </div>

          {/* Tags list inside the post */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-[#EAE6DF]">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-brand bg-[#FAF9F6] border border-[#EAE6DF] px-3 py-1 rounded-full font-light"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Post Feedback Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-4 border-y border-[#EAE6DF]/80">
            <div className="text-center sm:text-left">
              <h4 className="text-sm font-semibold text-gray-800">이 아티클이 깊은 영감이 되셨나요?</h4>
              <p className="text-xs text-gray-400 mt-0.5">따뜻한 공감을 눌러 필진들에게 진심을 전해보세요.</p>
            </div>

            <div className="flex items-center gap-3">
              {/* Like trigger button */}
              <button
                id="reader-like-action-btn"
                onClick={() => onLike(post.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                  liked
                    ? 'bg-brand-accent text-[#FAF9F6] border-brand-accent shadow-xs scale-105 font-semibold'
                    : 'bg-[#FAF9F6] text-gray-500 border-[#EAE6DF] hover:border-brand-accent hover:text-brand-accent'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                <span>따뜻한 공감 ({post.likes})</span>
              </button>

              <button
                id="reader-share-link-action-btn"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-brand-light text-brand rounded-full border border-brand/5 text-xs font-semibold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-brand" />
                    <span>링크 복사됨</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>공유하기</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Related Articles recommendation section */}
          <section className="space-y-4 pt-4">
            <h3 className="font-serif text-lg font-bold text-brand-dark">솔로라이프랩의 다른 이야기</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((related) => (
                <div
                  id={`related-card-${related.id}`}
                  key={related.id}
                  onClick={() => onSelectPost(related)}
                  className="flex gap-3 bg-[#FAF9F6] border border-[#EAE6DF] p-3 rounded-xl hover:border-brand/20 cursor-pointer group transition-all"
                >
                  <img
                    src={related.imageUrl}
                    alt={related.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="space-y-1 overflow-hidden">
                    <span className="text-[9px] uppercase font-semibold text-brand tracking-wider">
                      {related.category}
                    </span>
                    <h4 className="text-xs font-bold leading-tight line-clamp-2 text-gray-800 group-hover:text-brand transition-colors">
                      {related.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
