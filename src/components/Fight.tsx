import Image from 'next/image';
import bear from '@/images/bear.jpg';
import styles from './Fight.module.css';

/** The level each animal first turns on the player. Keep in step with the game's levels. */
const fighters = [
  { name: 'Boars', level: 4 }, { name: 'Camels', level: 7 }, { name: 'Lions', level: 10 },
  { name: 'Oryx', level: 12 }, { name: 'Bears', level: 16 }, { name: 'Buffalo', level: 17 },
];

export function Fight() {
  return (
    <section className={styles.section} id="fight">
      <Image className={styles.picture} src={bear} alt="A bear rearing up at the hunter at night" sizes="(max-width: 860px) 160vw, 100vw" placeholder="blur" />
      <div className={styles.words}>
        <h2>Dinner fights back</h2>
        <p className="lead">Wounded animals charge. Lions and bears come looking for you. Step away when one rears up, then strike with your knife.</p>
        <ul>{fighters.map(f => <li key={f.name}><b>{f.name}</b>from level {f.level}</li>)}</ul>
      </div>
    </section>
  );
}
