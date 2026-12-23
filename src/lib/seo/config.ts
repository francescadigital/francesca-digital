// Local and preview builds can omit the public origin.
function publicOrigin(value: string | undefined) {
  if (!value) return undefined;

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    return undefined;
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    !/^[a-z0-9.-]+\.[a-z][a-z0-9-]+$/i.test(url.hostname) ||
    /\.(localhost|local|internal|test|invalid|example)$/.test(url.hostname)
  ) {
    return undefined;
  }

  return url.origin;
}

const vercelOrigin =
  process.env.VERCEL_ENV === "production" &&
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;

export const seoConfig = {
  siteName: "Francesca Digital",
  defaultTitle: "Разработка и редизайн сайтов | Francesca Digital",
  description:
    "Francesca Digital — студия веб-разработки. Создаём сайты с нуля, обновляем дизайн и дорабатываем действующие веб-проекты.",
  siteUrl:
    publicOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    publicOrigin(vercelOrigin),
  locale: "ru_RU",
  language: "ru",
  creator: "Francesca Digital",
  category: "Студия веб-разработки",
  keywords: [
    "создание сайтов",
    "веб-разработка",
    "редизайн сайта",
    "техническая доработка сайтов",
  ],
} as const;

export function absoluteUrl(path: string) {
  return seoConfig.siteUrl ? new URL(path, seoConfig.siteUrl).href : undefined;
}
