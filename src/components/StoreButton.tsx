import { site } from '@/config/site';
import styles from './StoreButton.module.css';

export function StoreButton() {
  if (!site.playStoreUrl) return <span className={styles.button}>Coming soon to Google Play</span>;
  return <a className={styles.button} href={site.playStoreUrl}>Get it on Google Play</a>;
}
