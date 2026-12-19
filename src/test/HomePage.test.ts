// @vitest-environment node
import { describe, it, expect } from 'vitest';
import HomePage from '../components/HomePage.astro';
import { renderAstroComponent } from './helpers';
import { defaultLocale, locales } from '../i18n/config';
import { messages } from '../i18n/messages';

describe('HomePage', () => {
  it.each(locales)(
    'renders localized metadata, landmarks, and controls in %s',
    async (locale) => {
      const result = await renderAstroComponent(HomePage, {
        props: { locale },
      });
      const html = result.innerHTML;
      const t = messages[locale];

      expect(html).toContain(`<title>${t.title}</title>`);
      expect(html).toContain(`<meta property="og:title" content="${t.title}">`);
      expect(html).toContain(
        `<meta name="twitter:title" content="${t.title}">`,
      );
      expect(html).toContain(
        '<meta name="referrer" content="strict-origin-when-cross-origin">',
      );
      expect(html).toContain('"@context":"https://schema.org"');
      expect(html).not.toContain('http://schema.org');
      const jsonLdScript = result.querySelector(
        'script[type="application/ld+json"]',
      );
      const schema = JSON.parse(jsonLdScript?.textContent ?? '{}') as {
        sameAs?: string[];
      };
      expect(schema.sameAs).toEqual(t.links.map((link) => link.url));

      const image = result
        .querySelector('meta[property="og:image"]')
        ?.getAttribute('content');
      expect(new URL(image ?? '').pathname).toBe(`/og/${locale}.png`);
      expect(
        result
          .querySelector('meta[name="twitter:image"]')
          ?.getAttribute('content'),
      ).toBe(image);
      expect(html).toContain(
        '<meta name="twitter:card" content="summary_large_image">',
      );
      for (const selector of [
        'meta[property="og:image:alt"]',
        'meta[name="twitter:image:alt"]',
      ]) {
        expect(result.querySelector(selector)?.getAttribute('content')).toBe(
          `${t.title} — ${t.headline}`,
        );
      }

      const controls = result.querySelector('header.base-layout__controls');
      expect(controls).toBeTruthy();
      const main = result.querySelector('main');
      expect(main).toBeTruthy();
      expect(main?.getAttribute('id')).toBeNull();
      expect(main?.getAttribute('tabindex')).toBeNull();
      expect(main?.getAttribute('role')).toBeNull();

      const skipLink = controls?.querySelector('.base-layout__skip-link');
      expect(skipLink?.getAttribute('href')).toBe('#main-content');
      expect(skipLink?.textContent?.trim()).toBe(t.skip_to_content);

      const profileHeader = result.querySelector('section.profile-header');
      expect(
        Array.from(profileHeader?.children ?? []).map((el) => el.tagName),
      ).toEqual(['HGROUP', 'SPAN']);

      const heading = profileHeader?.querySelector(
        'hgroup > h1#main-content.profile-header__title',
      );
      expect(heading?.getAttribute('tabindex')).toBe('-1');
      expect(heading?.textContent?.trim()).toBe(t.name);
      const headline = profileHeader?.querySelector(
        'hgroup > p.profile-header__headline',
      );
      expect(headline?.textContent?.trim()).toBe(t.headline);
      expect(
        main?.querySelector('.skyline__cat')?.getAttribute('aria-label'),
      ).toBe(t.pause_cat);
      const nickname = result.querySelector('.profile-header__nickname');
      expect(nickname?.tagName).toBe('BUTTON');
      expect(nickname?.getAttribute('type')).toBe('button');
      expect(nickname?.getAttribute('tabindex')).toBeNull();
      expect(nickname?.getAttribute('aria-expanded')).toBe('false');
      expect(nickname?.getAttribute('aria-describedby')).toBeNull();
      expect(nickname?.textContent?.trim()).toBe('r3nya');

      const tooltipId = nickname?.getAttribute('aria-controls');
      const tooltip = result.querySelector(`[id="${tooltipId}"]`);
      expect(tooltip?.getAttribute('role')).toBe('tooltip');
      expect(tooltip?.textContent?.trim()).toBe(t.alias_label);

      const langNav = result.querySelector('[data-testid="lang-switcher"]');
      expect(langNav?.getAttribute('aria-label')).toBe(t.language_switcher);
      expect(langNav?.querySelector('ul')?.getAttribute('role')).toBeNull();
      const currentLang = langNav?.querySelector('[aria-current="true"]');
      expect(currentLang?.getAttribute('data-lang')).toBe(locale);
      expect(currentLang?.textContent?.trim()).toBe(locale);

      for (const code of locales.filter((item) => item !== locale)) {
        const link = langNav?.querySelector(`a[data-lang="${code}"]`);
        expect(link?.getAttribute('href')).toBe(
          code === defaultLocale ? '/' : `/${code}/`,
        );
        expect(link?.getAttribute('lang')).toBe(code);
        expect(link?.getAttribute('hreflang')).toBe(code);
      }

      const toggle = result.querySelector('button[data-theme-toggle]');
      expect(toggle?.getAttribute('aria-label')).toBe(t.dark_theme);
      expect(toggle?.getAttribute('aria-pressed')).toBe('false');
      expect(toggle?.hasAttribute('hidden')).toBe(true);

      const socialNav = result.querySelector('nav.social-links');
      expect(socialNav?.getAttribute('aria-label')).toBe(t.social_links);
      expect(socialNav?.querySelectorAll('ul > li')).toHaveLength(
        t.links.length,
      );

      const links = socialNav?.querySelectorAll('.social-links__link') ?? [];
      t.links.forEach((expected, index) => {
        const link = links[index];
        expect(link?.getAttribute('href')).toBe(expected.url);
        expect(link?.getAttribute('rel')).toBe('me noopener noreferrer');
        expect(link?.getAttribute('target')).toBe('_blank');
        expect(
          link?.querySelector('.social-links__title')?.textContent?.trim(),
        ).toBe(expected.title);
        expect(
          link
            ?.querySelector('.social-links__arrow')
            ?.getAttribute('aria-hidden'),
        ).toBe('true');
      });
    },
  );
});
