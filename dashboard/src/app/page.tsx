
'use client';
import { useState } from 'react';
import ArtistSelector from '@/components/ArtistSelector';
import InsightCard from '@/components/InsightCard';
import ReviewList from '@/components/ReviewList';
import { Artist } from '@/types';
import { MOCK_INSIGHTS, MOCK_REVIEWS } from '@/mock/data';

export default function Home() {
  const [selectedArtist, setSelectedArtist] = useState<Artist>('CORTIS');

  const currentInsight = MOCK_INSIGHTS.find(i => i.artist === selectedArtist) || MOCK_INSIGHTS[0];
  const filteredReviews = MOCK_REVIEWS; // 실제로는 필터링 로직 추가 필요

  return (
    <main>
      <header style={{ marginBottom: '2rem' }}>
        <h1>K-Merch Radar</h1>
        <p style={{ color: 'var(--text-sub)' }}>K-팝 굿즈 SNS 반응 분석 대시보드</p>
      </header>

      <section>
        <h2>컨트롤 타워</h2>
        <div className="card">
          <ArtistSelector selected={selectedArtist} onChange={setSelectedArtist} />
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-sub)' }}>
                수집 키워드 입력
              </label>
              <input 
                type="text" 
                placeholder="예: 2nd EP GREENGREEN Official Merch"
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  borderRadius: '6px', 
                  border: '1px solid var(--border-color)',
                  fontSize: '1rem'
                }}
              />
            </div>
            <button className="primary" style={{ padding: '0.75rem 2rem' }}>
              실시간 SNS 반응 수집 시작
            </button>
          </div>
        </div>
      </section>

      <div className="grid">
        <section>
          <InsightCard insight={currentInsight} />
        </section>
        <section>
          <ReviewList reviews={filteredReviews} />
        </section>
      </div>

      <section style={{ marginTop: '2rem' }}>
        <div className="card">
          <h2>CS 리스크 얼럿 보드</h2>
          <p style={{ color: 'var(--text-sub)', fontStyle: 'italic' }}>
            불량, 파손, 누락 등 긴급 대응이 필요한 게시글이 여기에 표시됩니다.
          </p>
          {/* Timeline component can be added here */}
        </div>
      </section>
    </main>
  );
}
