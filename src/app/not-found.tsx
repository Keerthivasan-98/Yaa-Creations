import { PageHero } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page *doesn’t exist*" intro="It may have moved during our website redesign." crumbs={[['Not found', '/404']]}>
      <ButtonLink href="/" size="lg" arrow>Back to home</ButtonLink>
      <ButtonLink href="/services" variant="outline" size="lg">Browse services</ButtonLink>
    </PageHero>
  );
}
