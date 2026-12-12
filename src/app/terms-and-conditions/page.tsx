import LegalPage from '@/components/LegalPage';
import { terms, legalUpdated } from '@/data/legal';
import { meta } from '@/lib/seo';

export const metadata = meta('Terms and Conditions', 'Terms governing the YAA Creations website and services.', '/terms-and-conditions');
export default function Page() {
  return <LegalPage title="Terms and Conditions" path="/terms-and-conditions" blocks={terms} updated={legalUpdated} />;
}
