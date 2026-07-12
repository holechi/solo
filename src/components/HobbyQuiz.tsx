/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Check, ArrowRight, RotateCcw, Compass, Calendar, BookOpen, AlertCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, HOBBY_RECOMMENDATIONS } from '../data';
import { HobbyRecommendation } from '../types';

interface HobbyQuizProps {
  onClose: () => void;
  onReadPostByTag: (tag: string) => void;
}

export const HobbyQuiz: React.FC<HobbyQuizProps> = ({ onClose, onReadPostByTag }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<HobbyRecommendation | null>(null);

  const handleSelectOption = (questionId: number, value: string) => {
    const updatedAnswers = { ...answers, [questionId]: value };
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      // Go to next question
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 300);
    } else {
      // Last question completed, start calculation
      setAnalyzing(true);
      setTimeout(() => {
        calculateRecommendation(updatedAnswers);
      }, 1500);
    }
  };

  const calculateRecommendation = (finalAnswers: Record<number, string>) => {
    const q1 = finalAnswers[1] || 'indoor';
    const q2 = finalAnswers[2] || 'nature';
    
    // Create lookup key, e.g. "indoor-nature", "desk-sensory"
    const lookupKey = `${q1}-${q2}`;
    const matched = HOBBY_RECOMMENDATIONS[lookupKey] || HOBBY_RECOMMENDATIONS['indoor-nature'];
    
    setResult(matched);
    setAnalyzing(false);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
    setAnalyzing(false);
  };

  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-6 animate-fade-in">
      {/* Outer Click to close */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Main Card Container */}
      <div className="relative w-full max-w-lg bg-[#FAF9F6] border border-[#EAE6DF] rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col min-h-[460px]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAE6DF] bg-white">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-brand animate-spin-slow" />
            <span className="font-serif text-sm font-bold text-brand-dark tracking-tight">
              SoloLife Lab 취향 큐레이션
            </span>
          </div>
          <button
            id="quiz-close-btn"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-brand hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Inner Body */}
        <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
          
          {/* STATE 1: ANALYZING LOADER */}
          {analyzing && (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-12">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-brand-light border-t-brand animate-spin" />
                <Compass className="w-6 h-6 text-brand-accent absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-brand-dark">당신의 취향 결 구성을 연구하는 중...</h3>
                <p className="text-xs text-gray-400">오롯한 취향 데이터와 일상 매칭 매트릭스를 조율하고 있습니다.</p>
              </div>
            </div>
          )}

          {/* STATE 2: RECOMMENDATION RESULT */}
          {!analyzing && result && (
            <div className="flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-bold">
                    CURATED RECOMMENDATION
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-dark">
                    {result.title}
                  </h3>
                </div>

                {/* Cover representation (cozy abstract or green pattern) */}
                <div className="bg-brand-light border border-brand/5 p-5 rounded-2xl space-y-4">
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-center font-serif">
                    "{result.description}"
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-brand/10 text-xs">
                    <div className="space-y-0.5">
                      <span className="text-gray-400 text-[10px]">난이도</span>
                      <p className="font-bold text-brand">{result.difficulty}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-gray-400 text-[10px]">준비 및 완성</span>
                      <p className="font-bold text-brand">{result.prepTime}</p>
                    </div>
                    <div className="col-span-2 space-y-0.5 pt-1">
                      <span className="text-gray-400 text-[10px]">기대 가치</span>
                      <p className="font-bold text-brand-dark">{result.benefit}</p>
                    </div>
                  </div>
                </div>

                {/* Sincerity Notice */}
                <div className="flex gap-2 p-3 bg-amber-50/50 rounded-xl border border-amber-200/40 text-[11px] text-amber-800 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span>
                    솔로라이프랩은 완성 후의 허탈감과 번거로운 도구 정리를 최소화하여, 오직 조용한 몰입과 기분 좋은 성취감만을 온전하게 남겨드립니다.
                  </span>
                </div>
              </div>

              {/* Actions Row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#EAE6DF]">
                {/* Find in newsroom deep link */}
                <button
                  id="quiz-read-article-btn"
                  onClick={() => onReadPostByTag(result.tag)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-brand text-[#FAF9F6] rounded-xl text-xs font-bold hover:bg-brand-dark transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  관련 큐레이션 기사 읽기
                </button>

                <button
                  id="quiz-retry-btn"
                  onClick={handleReset}
                  className="py-3 px-4 bg-white text-gray-500 border border-[#EAE6DF] rounded-xl text-xs font-bold hover:bg-gray-50 hover:text-brand flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  다시 시작하기
                </button>
              </div>
            </div>
          )}

          {/* STATE 3: INTERACTIVE QUIZ QUESTIONS */}
          {!analyzing && !result && currentQuestion && (
            <div className="flex-1 flex flex-col justify-between">
              
              {/* Question Statement */}
              <div className="space-y-5">
                {/* Question Progress Tracker */}
                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <span className="font-semibold uppercase tracking-wider text-brand">Question {currentQuestion.id} of {QUIZ_QUESTIONS.length}</span>
                  <div className="flex gap-1">
                    {QUIZ_QUESTIONS.map((q, idx) => (
                      <div
                        key={q.id}
                        className={`w-4 h-1 rounded-full transition-colors ${
                          idx === currentStep ? 'bg-brand' : idx < currentStep ? 'bg-brand/40' : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-serif text-base sm:text-lg font-bold text-brand-dark leading-snug">
                  {currentQuestion.text}
                </h3>
              </div>

              {/* Selection Options Grid */}
              <div className="space-y-3 pt-6">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.value;
                  return (
                    <button
                      id={`quiz-option-${currentQuestion.id}-${option.value}`}
                      key={option.value}
                      onClick={() => handleSelectOption(currentQuestion.id, option.value)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-brand bg-brand-light ring-1 ring-brand shadow-xs'
                          : 'border-[#EAE6DF] bg-white hover:border-brand/40 hover:bg-gray-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="text-xs sm:text-sm font-medium text-brand-dark leading-tight">
                            {option.text}
                          </p>
                          <p className="text-[11px] text-gray-400 font-light">
                            {option.description}
                          </p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'border-brand bg-brand text-white' : 'border-gray-300'
                        }`}>
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] text-center text-gray-400 pt-6">
                진정성 있는 매칭 알고리즘을 사용해 최적의 아날로그 쉼을 설계해 드립니다.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
