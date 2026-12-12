import LegalPage from '@/components/LegalPage';
import { privacy, legalUpdated } from '@/data/legal';
import { meta } from '@/lib/seo';

export const metadata = meta('Privacy Policy', 'How YAA Creations collects, uses and protects personal information.', '/privacy-policy');
export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" blocks={privacy} updated={legalUpdated} />;
}
