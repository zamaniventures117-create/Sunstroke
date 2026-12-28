import Image from 'next/image';
import { site } from '@/config/site';
import hero from '@/images/hero.jpg';
import { StoreButton } from './StoreButton';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <Image className={styles.picture} src={hero} alt="" fill preload sizes="(max-width: 700px) 200vw, 100vw" placeholder="blur" />
      <h1>{site.name}</h1>
      <div className={styles.get}>
        <p>They threw you out of a helicopter over the desert. Now there is a hungry line at your gate.</p>
        <StoreButton />
      </div>
    </section>
  );
}
