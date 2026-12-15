import { FilmStrips, PhotoWall } from '@/components/Gallery';
import { PageHero, Section } from '@/components/site';
import { photos, src } from '@/data/gallery';
import { JsonLd } from '@/components/site';
import { abs, meta } from '@/lib/seo';

export const metadata = meta('Gallery – Life at YAA Creations', 'Photos from YAA Creations: celebrations, team outings, events and everyday work at our Tamil Nadu offices.', '/gallery');

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ImageGallery', name: 'Life at YAA Creations', image: photos.map((p) => ({ '@type': 'ImageObject', contentUrl: abs(src(p)), caption: p.caption })) }} />
      <PageHero eyebrow="Gallery" title="Life at *YAA Creations*" crumbs={[['Gallery', '/gallery']]}
        intro="Celebrations, outings, events and ordinary working days with the team." />
      <FilmStrips />
      <Section tone="paper" id="wall"><div className="wrap"><h2 className="sr-only">Photo wall</h2><PhotoWall /></div></Section>
    </>
  );
}
