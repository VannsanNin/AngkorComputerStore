import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, keywords, image }) {
  const fullTitle = title
    ? `${title} | Angkor Computer Store`
    : 'Angkor Computer Store - Premium Computers & Accessories'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
    </Helmet>
  )
}
