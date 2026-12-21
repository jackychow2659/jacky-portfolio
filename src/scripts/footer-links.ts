// MOCKUP (footer): the contact links every footer variant shows, in English or Chinese.
import { links } from '../data/site';
import { zh } from '../i18n';

export interface FooterLink { id: 'email' | 'linkedin' | 'behance' | 'cv'; label: string; value: string; href: string; external?: boolean; file?: boolean }

export function footerLinks(isZh: boolean): FooterLink[] {
  return [
    { id: 'email', label: isZh ? zh('about.contact.email') : 'Email', value: links.email, href: `mailto:${links.email}` },
    { id: 'linkedin', label: 'LinkedIn', value: '/jackychowdesigns', href: links.linkedin, external: true },
    { id: 'behance', label: 'Behance', value: '/jackychowdesigns', href: links.behance, external: true },
    { id: 'cv', label: isZh ? zh('about.contact.cv') : 'CV', value: isZh ? zh('about.contact.cv_value') : 'Download (PDF)', href: isZh ? links.cvZh : links.cv, external: true, file: true },
  ];
}

/** The small download arrow the About page puts after CV and Portfolio. */
/** Arrow Shift for link icons (21 Dec): two copies of the icon; on hover, focus or a tap the first
 *  leaves along the icon's direction and the second comes in behind it. Styles in global.css */
export const shiftIcon = (svg: string, dir: 'out' | 'down') => `<span class="ico-shift ico-shift--${dir}" aria-hidden="true">${svg}${svg}</span>`;
export const DOWNLOAD_ICON = '<svg class="ft-dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 11.5v2h11v-2" /></svg>';

export const COPY = '© Jacky Chow 2026';
