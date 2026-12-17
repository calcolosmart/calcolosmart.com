/**
 * CalcoloSmart.com - Guide editoriali pubblicate
 */

import { Article } from './articles-types';
import { ARTICLES_PART1 } from './articles-part1';
import { ARTICLES_PART2 } from './articles-part2';
import { ARTICLES_GUIDES2026 } from './articles-guides2026';

export * from './articles-types';

export const ARTICLES: Article[] = [
  ...ARTICLES_PART1,
  ...ARTICLES_PART2,
  ...ARTICLES_GUIDES2026,
];

export const articles = ARTICLES;
