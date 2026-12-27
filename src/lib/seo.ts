import { profile } from '../data/profile';

/** Visible site identity used in headings, titles, and search metadata. */
export const siteName = '大衆酒場 冴';

/** Name shown in the homepage heading. Kept short so search titles stay readable. */
export const personName = '山室 冴';

export function homeTitle(): string {
  return `${personName}（${profile.jobTitle}）｜${siteName}`;
}

export function pageTitle(title: string): string {
  return `${title}｜${siteName}`;
}
