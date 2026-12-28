import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/config/site';
import icon from '@/images/icon.png';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link className="brand" href="/"><Image src={icon} alt="" width={40} height={40} /><span>{site.name}</span></Link>
        <p>Made by {site.organization}</p>
        <Link href="/privacy">Privacy policy</Link>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </footer>
  );
}
