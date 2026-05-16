
import { Review } from '@/types';
import styles from './ReviewList.module.css';

interface Props {
  reviews: Review[];
}

export default function ReviewList({ reviews }: Props) {
  return (
    <div className="card">
      <h2>SNS 실시간 반응</h2>
      <div className={styles.list}>
        {reviews.map((review) => (
          <div key={review.id} className={styles.item}>
            <div className={styles.header}>
              <span className={styles.channel}>{review.channel}</span>
              <span className={`${styles.sentiment} ${styles[review.sentiment === '긍정' ? 'pos' : review.sentiment === '부정' ? 'neg' : 'neu']}`}>
                {review.sentiment}
              </span>
              <span className={styles.date}>{new Date(review.createdAt).toLocaleDateString()}</span>
            </div>
            <p className={styles.content}>{review.content}</p>
            <div className={styles.footer}>
              <span className={styles.author}>@{review.author}</span>
              <a href={review.url} target="_blank" rel="noopener noreferrer" className={styles.link}>원문 보기</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
