import type { Locale } from './config';

export type Messages = {
  title: string;
  name: string;
  headline: string;
  description: string;
  skip_to_content: string;
  dark_theme: string;
  pause_snow: string;
  pause_cat: string;
  alias_label: string;
  language_switcher: string;
  social_links: string;
  links: {
    title: string;
    url: string;
  }[];
};

export const commonLinks = {
  github: { title: 'GitHub', url: 'https://github.com/r3nya' },
  linkedin: {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/r3nya',
  },
  telegram: {
    title: 'Telegram',
    url: 'https://t.me/r3nya',
  },
  twitter: { title: 'X/Twitter', url: 'https://x.com/r3nya' },
} as const;

export const messages: Record<Locale, Messages> = {
  en: {
    pause_cat: 'Pause cat animation',
    title: 'Andrei Makarov aka r3nya',
    name: 'Andrei Makarov',
    headline: 'Software Developer',
    description: "Andrei Makarov's homepage",
    skip_to_content: 'Skip to content',
    dark_theme: 'Dark theme',
    pause_snow: 'Pause snow',
    alias_label: 'Also known as',
    language_switcher: 'Language switcher',
    social_links: 'Social links',
    links: [
      commonLinks.github,
      commonLinks.linkedin,
      commonLinks.telegram,
      commonLinks.twitter,
    ],
  },
  ru: {
    pause_cat: 'Приостановить анимацию кота',
    title: 'Андрей Макаров aka r3nya',
    name: 'Андрей Макаров',
    headline: 'Разработчик ПО',
    description: 'Домашняя страница Андрея Макарова',
    skip_to_content: 'Перейти к содержанию',
    dark_theme: 'Тёмная тема',
    pause_snow: 'Остановить снег',
    alias_label: 'Также известен как',
    language_switcher: 'Выбор языка',
    social_links: 'Социальные сети',
    links: [
      commonLinks.github,
      commonLinks.linkedin,
      commonLinks.telegram,
      commonLinks.twitter,
    ],
  },
  es: {
    pause_cat: 'Pausar la animación del gato',
    title: 'Andrei Makárov aka r3nya',
    name: 'Andrei Makárov',
    headline: 'Desarrollador',
    description: 'Página web de Andrei Makárov',
    skip_to_content: 'Saltar al contenido',
    dark_theme: 'Tema oscuro',
    pause_snow: 'Pausar nieve',
    alias_label: 'También conocido como',
    language_switcher: 'Selector de idioma',
    social_links: 'Redes sociales',
    links: [
      commonLinks.github,
      commonLinks.linkedin,
      commonLinks.telegram,
      commonLinks.twitter,
    ],
  },
};
