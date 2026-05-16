
import { Insight } from '@/types';
import styles from './InsightCard.module.css';

interface Props {
  insight: Insight;
}

export default function InsightCard({ insight }: Props) {
  return (
    <div className="card">
      <h2>MD 인사이트 요약</h2>
      <div className={styles.sentimentSection}>
        <div className={styles.sentimentScore}>
          <span className={styles.label}>긍정 지수</span>
          <span className={styles.score}>{insight.sentimentScore}%</span>
        </div>
        <div className={styles.aiSummary}>
          <span className={styles.label}>AI 한줄평</span>
          <p>{insight.aiSummary}</p>
        </div>
      </div>
      <div className={styles.attributes}>
        <AttributeBar label="디자인" score={insight.attributeScores.design} />
        <AttributeBar label="가격" score={insight.attributeScores.price} />
        <AttributeBar label="배송/CS" score={insight.attributeScores.delivery} />
      </div>
    </div>
  );
}

function AttributeBar({ label, score }: { label: string; score: number }) {
  return (
    <div className={styles.attrRow}>
      <span className={styles.attrLabel}>{label}</span>
      <div className={styles.barBg}>
        <div className={styles.barFill} style={{ width: `${score}%` }}></div>
      </div>
      <span className={styles.attrScore}>{score}점</span>
    </div>
  );
}
