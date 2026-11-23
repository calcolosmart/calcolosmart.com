'use client';

import dynamic from 'next/dynamic';

const CalculatorDispatcher = dynamic(() => import('./CalculatorDispatcher'), {
  ssr: false,
});

export function CalculatorWrapper({ slug }: { slug: string }) {
  return <CalculatorDispatcher slug={slug} />;
}
