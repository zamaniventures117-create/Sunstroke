import Image from 'next/image';
import crew from '@/images/crew.jpg';
import styles from './Crew.module.css';

const hires = [
  { name: 'Hunters', job: 'Go out, shoot and bring the animals back.' },
  { name: 'Cooks', job: 'Chop, roast and fill the counter.' },
  { name: 'Better tools', job: 'A bigger grill, a stronger bow, and a back that carries three animals at once.' },
];

export function Crew() {
  return (
    <section className={styles.section} id="crew">
      <div className={styles.words}>
        <h2>Then pay someone else to do it</h2>
        <p className="lead">Every coin can go back into the camp. Spend early and the place runs without you.</p>
        <dl>{hires.map(h => <div key={h.name}><dt>{h.name}</dt><dd>{h.job}</dd></div>)}</dl>
      </div>
      <Image className={styles.picture} src={crew} alt="Hired hunters and cooks working in the camp" sizes="(max-width: 860px) 100vw, 60vw" placeholder="blur" />
    </section>
  );
}
