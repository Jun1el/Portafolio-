import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  jsonLd?: object;
}

export default function SEO({ title, description, jsonLd }: SEOProps) {
  const fullTitle = `${title} - Andres La Torre`;
  const canonicalUrl = `https://andres-latorre.onrender.com${window.location.pathname}`;
  const imageUrl = 'https://andres-latorre.onrender.com/images/foto.png';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="es_PE" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
