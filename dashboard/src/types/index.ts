
export type Artist = 'BTS' | 'TXT' | 'CORTIS' | 'TWS';

export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl?: string;
  link?: string;
}

export interface Review {
  id: string;
  channel: string;
  content: string;
  author: string;
  url: string;
  sentiment: '긍정' | '부정' | '중립';
  category: '디자인/퀄리티' | '가격' | '배송/CS' | '바이럴';
  score: number;
  summary: string;
  createdAt: string;
}

export interface Insight {
  artist: Artist;
  sentimentScore: number; // 0-100
  attributeScores: {
    design: number;
    price: number;
    delivery: number;
  };
  aiSummary: string;
}
