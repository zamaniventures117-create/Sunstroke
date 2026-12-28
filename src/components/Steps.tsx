import Image from 'next/image';
import carry from '@/images/carry.jpg';
import gate from '@/images/gate.jpg';
import hunt from '@/images/hunt.jpg';
import roast from '@/images/roast.jpg';
import serve from '@/images/serve.jpg';
import styles from './Steps.module.css';

const steps = [
  { image: gate, alt: 'The player running out through the open camp gate', title: 'Leave through the gate', text: 'It opens as you reach it and shuts behind you. The animals are out there.' },
  { image: hunt, alt: 'The player shooting an arrow at a gazelle', title: 'Get in range', text: 'Your bow fires by itself. Hares bolt. Boars and buffalo charge back.' },
  { image: carry, alt: 'The player carrying a gazelle across their shoulders', title: 'Shoulder it', text: 'Walk up to your kill and bring it home.' },
  { image: roast, alt: 'Meat roasting on the camp grill', title: 'Chop and roast', text: 'From the block to the grill, while the line watches.' },
  { image: serve, alt: 'People lined up at the striped counter', title: 'Serve the line', text: 'Fast service earns a tip. Slow service sends people home.' },
];

export function Steps() {
  return (
    <section className={`band ${styles.section}`} id="game">
      <div className="inner">
        <h2>Hunt it, carry it, roast it, sell it</h2>
        <p className="lead">Drag your thumb to walk. Everything else happens when you get close.</p>
        <ol className={styles.list}>
          {steps.map(step => (
            <li key={step.title}>
              <Image src={step.image} alt={step.alt} sizes="(max-width: 540px) 100vw, 50vw" placeholder="blur" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
