import Head from "next/head";

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SITE_URL = "https://cipherstracers.com";
const DEFAULT_IMAGE = `${SITE_URL}/generated/blockchain-investigation.png`;
const DEFAULT_TITLE = "Cipher Trace | Crypto Scam Reporting & Blockchain Tracing";
const DEFAULT_DESCRIPTION = "Organise evidence, trace blockchain transactions and prepare reports about suspected cryptocurrency scams for exchanges and authorities.";

export function SEOElements({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  url = SITE_URL,
}: SEOProps) {
  const absoluteImage = image.startsWith("/") ? `${SITE_URL}${image}` : image;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Cipher Trace" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
    </>
  );
}

export function SEO(props: SEOProps) {
  const title = props.title || DEFAULT_TITLE;
  const description = props.description || DEFAULT_DESCRIPTION;
  const url = props.url || SITE_URL;
  const image = props.image ? (props.image.startsWith("/") ? `${SITE_URL}${props.image}` : props.image) : DEFAULT_IMAGE;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Cipher Trace" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}