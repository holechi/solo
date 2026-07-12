/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, BookOpen, Menu, X, HelpCircle, Heart } from 'lucide-react';
import { BlogCategory } from '../types';

interface HeaderProps {
  currentCategory: BlogCategory | 'All';
  onSelectCategory: (category: BlogCategory | 'All') => void;
  onOpenQuiz: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenQuiz,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const categories: (BlogCategory | 'All')[] = [
    'All',
    'Brand Story',
    'Hobby Curation',
    'Solo-log',
    'News & Insight',
  ];

  const categoryTranslations: Record<string, string> = {
    'All': '전체 보기',
    'Brand Story': '브랜드 스토리',
    'Hobby Curation': '취미 큐레이션',
    'Solo-log': '솔로로그(리뷰)',
    'News & Insight': '인사이트 & 뉴스',
  };

  return (
    <header id="newsroom-header" className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#EAE6DF] transition-all duration-300">
      {/* Top Banner: Slogan */}
      <div className="bg-brand text-[#FAF9F6] py-2 text-center text-xs tracking-wider font-light font-sans hidden sm:block">
        "혼자 보내는 시간의 질이, 당신의 삶의 질을 결정합니다."
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div className="flex flex-col cursor-pointer select-none" onClick={() => { onSelectCategory('All'); setMobileMenuOpen(false); }}>
            <span className="font-serif text-2xl font-bold text-brand tracking-tight flex items-center gap-1.5">
              SoloLife Lab
              <span className="text-brand-accent text-lg">.</span>
            </span>
            <span className="text-[9px] font-mono tracking-[0.25em] text-brand-medium text-gray-500 uppercase font-semibold leading-none mt-0.5">
              News & Storyroom
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {categories.map((cat) => (
              <button
                id={`nav-cat-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`text-sm tracking-tight transition-colors duration-200 cursor-pointer font-medium py-2 ${
                  currentCategory === cat
                    ? 'text-brand border-b-2 border-brand font-semibold'
                    : 'text-gray-500 hover:text-brand'
                }`}
              >
                {categoryTranslations[cat]}
              </button>
            ))}
          </nav>

          {/* Action Button: Curation Quiz */}
          <div className="hidden md:flex items-center">
            <button
              id="header-quiz-btn"
              onClick={onOpenQuiz}
              className="group flex items-center gap-1.5 px-4 py-2 bg-brand text-[#FAF9F6] rounded-full text-xs font-semibold tracking-tight shadow-sm hover:bg-brand-dark transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
              나의 취미 성향 분석하기
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-3">
            <button
              id="mobile-quiz-btn-header"
              onClick={onOpenQuiz}
              className="flex items-center gap-1 px-3 py-1.5 bg-brand-light text-brand rounded-full text-xs font-medium border border-brand/10 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-brand-accent" />
              취향 분석
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand p-1 rounded-md focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Horizontal scrolling navigation for mobile (Very sleek, app-like) */}
      <div className="md:hidden border-t border-[#EAE6DF] bg-[#FAF9F6]">
        <div className="flex overflow-x-auto py-3 px-4 scrollbar-none gap-2">
          {categories.map((cat) => (
            <button
              id={`mobile-nav-cat-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`flex-shrink-0 text-xs px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-medium ${
                currentCategory === cat
                  ? 'bg-brand text-[#FAF9F6] font-semibold'
                  : 'bg-[#FAF9F6] text-gray-500 border border-[#E5E2DA] hover:text-brand hover:border-brand/40'
              }`}
            >
              {categoryTranslations[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile drawer menu (if opened) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EAE6DF] bg-[#FAF9F6] px-4 py-6 space-y-4 animate-fade-in absolute left-0 right-0 shadow-lg">
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                id={`drawer-cat-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                key={cat}
                onClick={() => {
                  onSelectCategory(cat);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm transition-all font-medium cursor-pointer ${
                  currentCategory === cat
                    ? 'bg-brand-light text-brand font-bold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {categoryTranslations[cat]}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EAE6DF]">
            <button
              id="drawer-quiz-btn"
              onClick={() => {
                onOpenQuiz();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-brand text-[#FAF9F6] rounded-xl text-sm font-semibold tracking-tight shadow-md hover:bg-brand-dark transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-brand-accent" />
              취미 성향 분석 (10초 무료)
            </button>
          </div>

          {/* Muted Philosophy statement in mobile drawer */}
          <div className="pt-2 text-center text-[10px] text-gray-400 font-serif italic">
            "혼자 보내는 시간의 질이, 당신의 삶의 질을 결정합니다."
          </div>
        </div>
      )}
    </header>
  );
};
