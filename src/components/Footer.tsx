/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Mail, Info, Heart } from 'lucide-react';

interface FooterProps {
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuiz }) => {
  return (
    <footer id="newsroom-footer" className="bg-[#FAF9F6] border-t border-[#EAE6DF] pt-16 pb-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-[#EAE6DF]">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-xl font-bold text-brand tracking-tight">
              SoloLife Lab<span className="text-brand-accent">.</span>
            </span>
            <p className="text-xs text-gray-500 font-serif italic max-w-sm leading-relaxed">
              "혼자 보내는 시간의 질이, 당신의 삶의 질을 결정합니다."
            </p>
            <p className="text-xs text-gray-500 max-w-md leading-relaxed font-sans">
              솔로라이프랩은 마켓컬리가 식재료 하나를 고를 때 쏟는 진심과 투명함을 닮아갑니다. 정보를 단순히 나열하기보다, '왜 이 취미가 당신의 삶을 근본적으로 변화시키는지' 그 깊은 지혜를 따뜻하고 진정성 있게 제안합니다.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-semibold tracking-wider text-brand-dark">블로그 카테고리</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>
                <span className="hover:text-brand transition-colors cursor-pointer font-medium">[Brand Story] 브랜드 가치관</span>
              </li>
              <li>
                <span className="hover:text-brand transition-colors cursor-pointer font-medium">[Hobby Curation] 매주 새로운 추천</span>
              </li>
              <li>
                <span className="hover:text-brand transition-colors cursor-pointer font-medium">[Solo-log] 깊이 있는 일상 인터뷰</span>
              </li>
              <li>
                <span className="hover:text-brand transition-colors cursor-pointer font-medium">[News & Insight] 뇌 과학 및 심리학 자료</span>
              </li>
            </ul>
          </div>

          {/* Interactive Call-to-Action Col */}
          <div className="md:col-span-4 space-y-4 bg-brand-light p-6 rounded-2xl border border-brand/5">
            <h4 className="text-xs font-bold tracking-tight text-brand flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-brand-accent animate-spin-slow" />
              당신의 주말은 어떤 색인가요?
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              취향 데이터 분석과 간단한 성향 진단을 통해 지금 이 순간 당신에게 가장 영감을 줄 수 있는 완벽한 아날로그 몰입을 발견해 드립니다.
            </p>
            <button
              id="footer-quiz-btn"
              onClick={onOpenQuiz}
              className="w-full py-2 bg-brand text-[#FAF9F6] text-xs font-bold rounded-xl shadow-sm hover:bg-brand-dark transition-colors duration-200 cursor-pointer"
            >
              성향 진단 시작하기 (10초 소요)
            </button>
          </div>

        </div>

        {/* Brand Information & Address */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[11px] text-gray-400">
          <div className="space-y-1.5 leading-relaxed">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-gray-500">
              <span>(주)솔로라이프랩 코리아</span>
              <span className="text-gray-300">|</span>
              <span>대표이사: 서한결</span>
              <span className="text-gray-300">|</span>
              <span>사업자등록번호: 220-88-12345</span>
            </div>
            <div>
              <span>서울특별시 강남구 테헤란로 427 솔로타워 11층</span>
              <span className="mx-2 text-gray-300">|</span>
              <span className="inline-flex items-center gap-0.5">
                <Mail className="w-3 h-3 inline" /> curator@sololifelab.com
              </span>
            </div>
            <p className="text-[10px] text-gray-400 font-sans mt-1">
              © 2026 SoloLife Lab. All rights reserved. 본 뉴스룸의 글과 사진은 저작권법의 보호를 받습니다.
            </p>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
            <span className="hover:text-brand cursor-pointer">이용약관</span>
            <span className="text-gray-300">•</span>
            <span className="hover:text-brand cursor-pointer font-semibold text-gray-500">개인정보처리방침</span>
            <span className="text-gray-300">•</span>
            <span className="hover:text-brand cursor-pointer">기사 제보</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
