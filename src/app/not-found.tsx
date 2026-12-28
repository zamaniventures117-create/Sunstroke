import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PageTitle } from '@/components/PageTitle';

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <PageTitle title="Nothing out here but sand">This page does not exist. <Link href="/">Go back to camp</Link>.</PageTitle>
      </main>
      <Footer />
    </>
  );
}
