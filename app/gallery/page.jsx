import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Stats from '@/components/Stats';
import GalleryHero from '@/components/gallery/GalleryHero';
import GalleryClient from '@/components/gallery/GalleryClient';

export const metadata = {
  title: 'CIATN Gallery | Moments of Learning, Growth & Excellence',
  description:
    'Explore the CIATN Gallery featuring student training, practical sessions, masterclasses, educational events and graduation moments.',
  openGraph: {
    title: 'CIATN Gallery | Moments of Learning, Growth & Excellence',
    description:
      'Explore the CIATN Gallery featuring student training, practical sessions, masterclasses, educational events and graduation moments.',
    type: 'website',
  },
};

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main className="gallery-page">
        <GalleryHero />

        <GalleryClient />

        <Stats />
      </main>
      <Footer />
    </>
  );
}
