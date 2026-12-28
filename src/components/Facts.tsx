import Link from 'next/link';
import styles from './Facts.module.css';

export function Facts() {
  return (
    <section className={`band ${styles.section}`}>
      <div className="inner">
        <h2>What you get</h2>
        <div className={styles.columns}>
          <div><h3>No ads, no purchases</h3><p>Nothing to buy and nothing to watch.</p></div>
          <div><h3>Plays offline</h3><p>No account and no connection needed.</p></div>
          <div><h3>Collects nothing</h3><p>Your progress stays on your device. <Link href="/privacy">Read the privacy policy</Link>.</p></div>
        </div>
      </div>
    </section>
  );
}
