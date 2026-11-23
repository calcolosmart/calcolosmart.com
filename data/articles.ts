/**
 * CalcoloSmart.com - Aggregatore Articoli Blog Monografici Completi (2000+ parole ciascuno)
 */

import { Article } from './articles-types';
import { ARTICLES_PART1 } from './articles-part1';
import { ARTICLES_PART2 } from './articles-part2';
import { ARTICLES_PART3 } from './articles-part3';

export * from './articles-types';

export const ARTICLES: Article[] = [
  ...ARTICLES_PART1,
  ...ARTICLES_PART2,
  ...ARTICLES_PART3,
];

export const articles = ARTICLES;
