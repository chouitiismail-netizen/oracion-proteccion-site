import HomeClient from '../components/HomeClient';
import JsonLd from '../components/JsonLd';
import { getSpiritualPages } from '../lib/content';
import { generateHomePageSchema } from '../lib/schema';

export default function HomePage() {
  const allPages = getSpiritualPages();
  const schemas = generateHomePageSchema();

  return (
    <>
      <JsonLd data={schemas} />
      <HomeClient allPages={allPages} />
    </>
  );
}
