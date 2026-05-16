
'use client';
import { Artist } from '@/types';
import styles from './ArtistSelector.module.css';

interface Props {
  selected: Artist;
  onChange: (artist: Artist) => void;
}

export default function ArtistSelector({ selected, onChange }: Props) {
  const artists: Artist[] = ['BTS', 'TXT', 'CORTIS', 'TWS'];

  return (
    <div className={styles.container}>
      {artists.map((artist) => (
        <button
          key={artist}
          className={`${styles.button} ${selected === artist ? styles.active : ''}`}
          onClick={() => onChange(artist)}
        >
          {artist}
        </button>
      ))}
    </div>
  );
}
