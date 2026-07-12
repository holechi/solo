/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Compass, Search, Heart, RefreshCw, Star, MessageSquare, BookOpen, Clock, HeartHandshake, Eye } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BlogCard } from './components/BlogCard';
import { BlogReader } from './components/BlogReader';
import { HobbyQuiz } from './components/HobbyQuiz';
import { BLOG_POSTS } from './data';
import { BlogPost, BlogCategory } from './types';

export default function App() {
  const [currentCategory, setCurrentCategory] = useState<BlogCategory | 'All'>('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [quizOpen, setQuizOpen] = useState(false);

  // Load and preserve likes and views via local storage
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('sololife_post_stats');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return BLOG_POSTS.map(p => {
          if (parsed[p.id]) {
            return {
              ...p,
              likes: parsed[p.id].likes ?? p.likes,
              views: parsed[p.id].views ?? p.views,
            };
          }
          return p;
        });
      } catch (e) {
        return BLOG_POSTS;
      }
    }
    return BLOG_POSTS;
  });

  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('sololife_liked_posts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Sync post stats back to local storage
  useEffect(() => {
    const statsMap: Record<string, { likes: number; views: number }> = {};
    posts.forEach(p => {
      statsMap[p.id] = { likes: p.likes, views: p.views };
    });
    localStorage.setItem('sololife_post_stats', JSON.stringify(statsMap));
  }, [posts]);

  // Sync liked posts record
  useEffect(() => {
    localStorage.setItem('sololife_liked_posts', JSON.stringify(likedPosts));
  }, [likedPosts]);

  const handleSelectPost = (post: BlogPost) => {
    let updatedPostObj = post;
    setPosts(prev => {
      const updated = prev.map(p => {
        if (p.id === post.id) {
          updatedPostObj = { ...p, views: p.views + 1 };
          return updatedPostObj;
        }
        return p;
      });
      return updated;
    });

    // Make sure the active reader gets the incremented view count
    setSelectedPost(updatedPostObj);
  };

  const handleLikePost = (postId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // Prevent card trigger
    }

    const isAlreadyLiked = likedPosts[postId];

    setLikedPosts(prev => ({
      ...prev,
      [postId]: !isAlreadyLiked,
    }));

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            likes: isAlreadyLiked ? p.likes - 1 : p.likes + 1,
          };
        }
        return p;
      })
    );

    // If currently reading, update selected post states
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(prev => {
        if (!prev) return null;
        return {
          ...prev,
          likes: isAlreadyLiked ? prev.likes - 1 : prev.likes + 1,
        };
      });
    }
  };

  // Match recommended quiz tags to post views
  const handleReadPostByTag = (tag: string) => {
    const matched = posts.find(p =>
      p.tags.includes(tag) ||
      p.tags.some(t => t.toLowerCase().includes(tag.toLowerCase())) ||
      p.title.includes(tag)
    );

    if (matched) {
      setQuizOpen(false);
      handleSelectPost(matched);
    } else {
      setQuizOpen(false);
      setSearchQuery(tag);
      setCurrentCategory('All');
    }
  };

  // Filter posts based on category and search query
  const filteredPosts = posts.filter(post => {
    const matchesCategory = currentCategory === 'All' || post.category === currentCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Highlighted Featured post (Brand Story Post 1)
  const featuredPost = posts.find(p => p.featured) || posts[0];

  return (
    <div id="sololife-newsroom" className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans selection:bg-brand/10 selection:text-brand">
      
      {/* Premium Header */}
      <Header
        currentCategory={currentCategory}
        onSelectCategory={(cat) => {
          setCurrentCategory(cat);
          setSearchQuery(''); // Reset search on tab change for clean flow
        }}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* BRAND STATEMENT & FEATURED HERO SECTION */}
        {currentCategory === 'All' && searchQuery === '' && (
          <section id="hero-featured" className="animate-fade-in space-y-8">
            
            {/* Header intro block */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-accent font-bold">
                BRAND PHILOSOPHY ACADEMY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-dark">
                고독을 다독이는 시간의 쉼표
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans font-light">
                우리는 바쁜 일상 속, 혼자 머무는 주말의 공백을 따뜻한 손동작과 향기로운 아날로그 감성으로 꽉 찬 충전으로 바꾸어 냅니다. 솔로라이프랩의 진정성 있는 큐레이션을 만나보세요.
              </p>
            </div>

            {/* Split layout Hero Card */}
            <div
              id="featured-hero-banner"
              onClick={() => handleSelectPost(featuredPost)}
              className="group relative grid grid-cols-1 md:grid-cols-12 bg-[#FAF9F6] border border-[#EAE6DF] rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand/20 transition-all duration-300 cursor-pointer"
            >
              {/* Left Column: Image */}
              <div className="md:col-span-7 relative aspect-video md:aspect-auto overflow-hidden bg-gray-100 min-h-[300px]">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute top-6 left-6 text-[10px] tracking-wider font-bold uppercase px-3 py-1 bg-brand text-[#FAF9F6] rounded-full border border-brand/10 shadow-xs">
                  ★ FEATURED STORY
                </span>
              </div>

              {/* Right Column: Narrative */}
              <div className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-white/40 backdrop-blur-xs">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-wider text-brand font-semibold">
                    {featuredPost.category}
                  </span>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-brand-dark group-hover:text-brand transition-colors duration-200">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="font-serif text-xs text-brand-medium font-medium text-gray-500">
                    {featuredPost.subtitle}
                  </p>
                  
                  <p className="text-xs text-gray-400 leading-relaxed font-light line-clamp-4">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-[#EAE6DF] text-xs text-gray-500 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand">{featuredPost.author}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-400 font-light font-mono">{featuredPost.date}</span>
                  </div>

                  <div className="flex items-center gap-2 text-brand-accent font-semibold text-xs tracking-tight">
                    <span>전체 읽기</span>
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

          </section>
        )}

        {/* ARTICLES FEED PORTAL */}
        <section id="articles-portal" className="space-y-8">
          
          {/* Controls Bar: Search & Status Indicators */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE6DF]">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-brand-dark flex items-center gap-2">
                <span>
                  {currentCategory === 'All' ? '아카이브 전체 이야기' : `${currentCategory} 아카이브`}
                </span>
                <span className="text-xs px-2 py-0.5 bg-brand-light text-brand rounded-full font-sans font-medium">
                  {filteredPosts.length}개의 기록
                </span>
              </h3>
              <p className="text-xs text-gray-400 font-light">
                {currentCategory === 'All'
                  ? '솔로라이프랩의 성장기, 취미 기획 뒷이야기, 뇌과학 정보와 인터뷰들을 둘러보세요.'
                  : `${currentCategory} 카테고리에 소장된 깊은 스토리들이 모여 있습니다.`}
              </p>
            </div>

            {/* Aesthetic Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
              <input
                id="search-posts-input"
                type="text"
                placeholder="키워드나 태그로 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#FAF9F6] border border-[#EAE6DF] rounded-xl text-xs placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand transition-all font-medium"
              />
              {searchQuery && (
                <button
                  id="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-[10px] text-gray-400 hover:text-brand font-bold cursor-pointer"
                >
                  지우기
                </button>
              )}
            </div>
          </div>

          {/* Core Grid Feed */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Staggered card rendering */}
              {filteredPosts.map((post, index) => (
                <React.Fragment key={post.id}>
                  
                  {/* Standard Blog Card */}
                  <BlogCard
                    post={post}
                    onSelect={handleSelectPost}
                    onLike={handleLikePost}
                    liked={!!likedPosts[post.id]}
                  />

                  {/* INSERT A BEAUTIFUL COMPACT INLINE BANNER AFTER THE 2ND POST FOR INTERACTION */}
                  {index === 1 && currentCategory === 'All' && searchQuery === '' && (
                    <div className="flex flex-col justify-between p-6 bg-brand text-[#FAF9F6] rounded-2xl border border-brand-dark/10 shadow-xs space-y-4">
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-wider text-brand-accent font-bold">
                          TASTE ARCHIVE ANALYSIS
                        </span>
                        <h4 className="font-serif text-lg font-bold leading-snug">
                          나에게 딱 맞는<br />밀도 높은 쉼 찾기
                        </h4>
                        <p className="text-[11px] text-[#FAF9F6]/80 leading-relaxed font-light">
                          원룸, 서재, 테라스 등 주거 성향과 기호 데이터를 기반으로 10초 만에 완벽한 무균 취향 키트를 분석해 제안해 드립니다.
                        </p>
                      </div>

                      <button
                        id="inline-promo-quiz-btn"
                        onClick={() => setQuizOpen(true)}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#FAF9F6] text-brand hover:bg-brand-light rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5 text-brand-accent animate-spin-slow" />
                        무료 취향 진단 받기
                      </button>
                    </div>
                  )}

                </React.Fragment>
              ))}

            </div>
          ) : (
            // No Results State
            <div className="text-center py-20 bg-white/40 border border-dashed border-[#EAE6DF] rounded-3xl space-y-3">
              <span className="text-brand text-2xl font-bold">✉</span>
              <h4 className="text-sm font-semibold text-gray-800">검색 결과가 존재하지 않습니다.</h4>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                해당 단어가 포함된 제목, 태그가 아카이브에 없습니다. 철자를 확인하시거나 다른 키워드로 검색해 보세요.
              </p>
              <button
                id="reset-filter-btn"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentCategory('All');
                }}
                className="px-4 py-1.5 bg-brand-light text-brand rounded-full text-xs font-semibold hover:bg-brand/10 transition-colors mt-2 cursor-pointer"
              >
                필터 초기화
              </button>
            </div>
          )}

        </section>

      </main>

      {/* Elegant Brand Footer */}
      <Footer onOpenQuiz={() => setQuizOpen(true)} />

      {/* ARTICLE FULL DETAILED READER PORTAL */}
      {selectedPost && (
        <BlogReader
          post={selectedPost}
          allPosts={posts}
          onClose={() => setSelectedPost(null)}
          onLike={handleLikePost}
          liked={!!likedPosts[selectedPost.id]}
          onSelectPost={handleSelectPost}
        />
      )}

      {/* CURATION QUIZ DIAGNOSTIC PORTAL */}
      {quizOpen && (
        <HobbyQuiz
          onClose={() => setQuizOpen(false)}
          onReadPostByTag={handleReadPostByTag}
        />
      )}

    </div>
  );
}
