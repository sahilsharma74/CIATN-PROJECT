import Image from 'next/image';
import styles from './GalleryHero.module.css';

export default function GalleryHero() {
  return (
    <section className={styles.hero} aria-label="Gallery banner">
      <div className={styles.content}>
        <h1 className={styles.heading}>Gallery</h1>
        <p className={styles.subtitle}>
          Moments of Learning, Growth &amp; Excellence
        </p>
        <span className={styles.accent} aria-hidden="true" />
      </div>

      <div className={styles.imageWrap} aria-hidden="true">
        <Image
          src="/images/gallery/ciatn-gallery-hero.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className={styles.photo}
        />
      </div>
    </section>
  );
}
