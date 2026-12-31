import Image from 'next/image';
import day from '@/images/day.jpg';
import dusk from '@/images/dusk.jpg';
import night from '@/images/night.jpg';
import storm from '@/images/storm.jpg';
import styles from './Skies.module.css';

const skies = [
  { image: day, alt: 'The player bringing roast meat to the counter in daylight', name: 'Day', text: 'Clear ground and quick hares.' },
  { image: dusk, alt: 'The player and a cook at the grill at dusk', name: 'Dusk', text: 'Long shadows, bigger orders.' },
  { image: storm, alt: 'Hunting camels and oryx in blowing sand', name: 'Sandstorm', text: 'You walk slower and see less.' },
  { image: night, alt: 'The camp at night, lit by the grill', name: 'Night', text: 'Hyenas come. Do not drop dinner.' },
];

export function Skies() {
  return (
    <section className={styles.section} id="levels">
      <div className={`band ${styles.intro}`}>
        <div className="inner">
          <h2>Thirty levels against the clock</h2>
          <p className="lead">Each one sets a target and a time limit. Finish early for three stars.</p>
        </div>
      </div>
      <div className={styles.strip}>
        {skies.map(sky => (
          <figure key={sky.name}>
            <Image src={sky.image} alt={sky.alt} sizes="(max-width: 860px) 50vw, 25vw" placeholder="blur" />
            <figcaption><b>{sky.name}</b>{sky.text}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
