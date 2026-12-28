import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PageTitle } from '@/components/PageTitle';
import { site } from '@/config/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: `Privacy policy for the mobile game ${site.name}. The game does not collect or share personal data.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <PageTitle title="Privacy policy">For the mobile game {site.name} and this website. In effect from {site.policyDate}.</PageTitle>
        <article className={styles.policy}>
          <p className={styles.short}>Sunstroke does not collect, send or sell any personal data. It has no account, no ads, no in-app purchases and no tracking.</p>

          <h2>Who we are</h2>
          <p>Sunstroke is made by {site.organization} (&quot;we&quot;). To ask about privacy, write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

          <h2>What the game stores on your device</h2>
          <p>The game saves these things in its own private storage, so you can carry on where you stopped:</p>
          <ul>
            <li>which levels you have completed and how many stars you earned</li>
            <li>whether the sound is on or off</li>
            <li>whether you have seen the opening scene</li>
          </ul>
          <p>We never receive this information. If backup is turned on in your device settings, Google or Apple may keep a copy in your own account, under their privacy policies.</p>

          <h2>What the game does not do</h2>
          <ul>
            <li>It does not ask for your name, email, phone number or age.</li>
            <li>It does not use your location, contacts, photos, camera or microphone.</li>
            <li>It does not contain advertising or analytics services.</li>
            <li>It does not share data with anyone, because it has none to share.</li>
          </ul>

          <h2>Permissions</h2>
          <p>The game uses vibration, sound settings and the ability to keep the screen on while you play. The software it is built with also declares network access. The game itself works offline and sends nothing over the network.</p>

          <h2>App stores</h2>
          <p>You download the game from a store such as Google Play. The store handles your download under its own privacy policy. It may give us totals, such as the number of installs, and technical crash reports from people who chose to share them. These do not tell us who you are.</p>

          <h2>Children</h2>
          <p>We do not knowingly collect information from anyone, including children. The game shows cartoon hunting.</p>

          <h2>Deleting your data</h2>
          <p>Uninstall the game, or clear its storage in your device settings, and your saved progress is removed from the device. We hold no copy. A backup in your Google or Apple account is managed in that account.</p>

          <h2>This website</h2>
          <p>These pages set no cookies and load nothing from other companies. The service that hosts them may keep standard server logs, such as IP addresses, for security. If you email us, we use your address only to reply.</p>

          <h2>Changes</h2>
          <p>If the game changes how it handles data, we will update this page and its date before that version is released.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
