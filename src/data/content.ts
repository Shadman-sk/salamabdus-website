import { ui, type Lang } from './ui';
import { services, type Service } from './services';
import { guides, type Guide } from './guides';
import { team } from './team';
import { faqs } from './faqs';
import { faqsBn, guidesBn, servicesBn, teamBn } from './bn';

export type { Lang };

/** Adds /bn in front of a site path for Bangla pages. */
export const localPath = (lang: Lang, path: string) => (lang === 'bn' ? `/bn${path}` : path);

export function getContent(lang: Lang) {
  const bn = lang === 'bn';
  const t = ui[lang];
  return {
    t,
    link: (path: string) => localPath(lang, path),
    services: bn ? services.map((s): Service => ({ ...s, ...servicesBn[s.slug] })) : services,
    guides: bn ? guides.map((g): Guide => ({ ...g, ...guidesBn[g.slug] })) : guides,
    team: bn ? team.map((m, i) => ({ ...m, ...teamBn[i] })) : team,
    faqs: bn ? faqsBn : faqs,
    nav: [
      { label: t.nav.about, href: localPath(lang, '/#about') },
      { label: t.nav.how, href: localPath(lang, '/#how') },
      { label: t.nav.guides, href: localPath(lang, '/#guides') },
      { label: t.nav.team, href: localPath(lang, '/#team') },
      { label: t.nav.contact, href: localPath(lang, '/#contact') },
    ],
  };
}
