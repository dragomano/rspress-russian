import { useHead, useLang } from '@rspress/core/runtime';
import styles from './index.module.scss';
import { showcaseSites } from './sites';
import { useMasonry } from './useMasonry';

const copy = {
  ru: {
    heading: 'Примеры сайтов',
    title: 'Примеры сайтов - Rspress по-русски',
    tagline: 'Сайты, созданные на Rspress.',
    contribute: 'Используете Rspress? ',
    share: 'Поделитесь своим сайтом',
    screenshot: (title: string) => `${title} — скриншот`,
  },
  zh: {
    heading: 'Showcase',
    title: 'Showcase - Rspress',
    tagline: '探索使用 Rspress 构建的网站。',
    contribute: '也在使用 Rspress？',
    share: '分享你的网站',
    screenshot: (title: string) => `${title} 网站截图`,
  },
  en: {
    heading: 'Showcase',
    title: 'Showcase - Rspress',
    tagline: 'Discover websites built with Rspress.',
    contribute: 'Using Rspress? ',
    share: 'Share your site',
    screenshot: (title: string) => `${title} screenshot`,
  },
};

export function Showcase() {
  const lang = useLang();
  const text = copy[lang as keyof typeof copy] ?? copy.en;
  const galleryRef = useMasonry();

  useHead({
    title: text.title,
    meta: [{ property: 'og:title', content: text.title }],
  });

  return (
    <main className={styles.showcase}>
      <header className={styles.header}>
        <div>
          <h1>{text.heading}</h1>
          <p>{text.tagline}</p>
        </div>
        <p className={styles.contribute}>
          {text.contribute}
          <a
            href="https://github.com/web-infra-dev/rspress/discussions/607"
            target="_blank"
            rel="noopener noreferrer"
          >
            {text.share}
          </a>
          {lang === 'zh' ? '。' : '.'}
        </p>
      </header>
      <ul ref={galleryRef} className={styles.gallery}>
        {showcaseSites.map(site => (
          <li key={site.url} className={styles.card}>
            <a href={site.url} target="_blank" rel="noopener noreferrer">
              <h2>
                {site.title}
                <span aria-hidden="true">↗</span>
              </h2>
              <img
                src={site.image}
                alt={text.screenshot(site.title)}
                width={site.width}
                height={site.height}
                loading="lazy"
                decoding="async"
              />
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
