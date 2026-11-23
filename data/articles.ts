/**
 * CalcoloSmart.com - Guide editoriali pubblicate
 */

import { Article } from './articles-types';
import { ARTICLES_PART1 } from './articles-part1';
import { ARTICLES_PART2 } from './articles-part2';

export * from './articles-types';

export const ARTICLES: Article[] = [
  ...ARTICLES_PART1,
  ...ARTICLES_PART2,
];

export const articles = ARTICLES;
