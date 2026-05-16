
import { Review, Insight } from '../types';

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    channel: 'X(Twitter)',
    content: '이번 CORTIS 가방 실물 대박.. 체인이 조금 약해보이긴 한데 디자인은 최고임',
    author: 'user123',
    url: 'https://twitter.com/...',
    sentiment: '긍정',
    category: '디자인/퀄리티',
    score: 4,
    summary: '디자인은 훌륭하나 체인 내구성이 우려됨',
    createdAt: '2026-05-15T10:00:00Z'
  },
  {
    id: '2',
    channel: 'Instiz',
    content: '위버스샵 또 배송 누락인가요? 포카가 안왔어요 ㅠㅠ',
    author: '무명팬',
    url: 'https://instiz.net/...',
    sentiment: '부정',
    category: '배송/CS',
    score: 1,
    summary: '포토카드 배송 누락 발생',
    createdAt: '2026-05-15T11:30:00Z'
  },
  {
    id: '3',
    channel: 'YouTube',
    content: '언박싱 해봤는데 가격대비 구성이 너무 혜자임! 대만족',
    author: 'K-Goods-Collector',
    url: 'https://youtube.com/...',
    sentiment: '긍정',
    category: '가격',
    score: 5,
    summary: '가격 대비 훌륭한 구성',
    createdAt: '2026-05-14T20:00:00Z'
  }
];

export const MOCK_INSIGHTS: Insight[] = [
  {
    artist: 'CORTIS',
    sentimentScore: 75,
    attributeScores: {
      design: 90,
      price: 60,
      delivery: 40
    },
    aiSummary: '이번 CORTIS 가방 굿즈는 디자인 만족도는 높으나, 체인 연결 부위 불량 이슈가 X(트위터)에서 15건 이상 보고되어 확인이 필요합니다.'
  }
];
