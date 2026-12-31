import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/config/site';
import icon from '@/images/icon.png';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link className="brand" href="/" aria-label={`${site.name} home`}><Image src={icon} alt="" width={40} height={40} /><span className={styles.name}>{site.name}</span></Link>
        <nav className={styles.nav} aria-label="Main">
          <Link href="/#game">The game</Link>
          <Link className={styles.extra} href="/#fight">Fights</Link>
          <Link href="/#crew">Your crew</Link>
          <Link className={styles.extra} href="/#levels">Levels</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}
