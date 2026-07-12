/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type BlogCategory = 'Brand Story' | 'Hobby Curation' | 'Solo-log' | 'News & Insight';

export interface BlogPost {
  id: string;
  category: BlogCategory;
  title: string;
  subtitle: string;
  summary: string;
  content: string[]; // Divided into paragraphs or structured sections
  author: string;
  role?: string;
  date: string;
  imageUrl: string;
  readTime: string;
  tags: string[];
  likes: number;
  views: number;
  featured?: boolean;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    value: string;
    description: string;
  }[];
}

export interface HobbyRecommendation {
  title: string;
  description: string;
  difficulty: string;
  prepTime: string;
  benefit: string;
  tag: string;
}
