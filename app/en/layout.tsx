import type { ReactNode } from 'react';
import { LocaleProvider } from '@/components/LocaleProvider';

/** Todo lo que cuelga de /en va en inglés, sea cual sea la preferencia de idioma del navegador. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider locale="en">
      <div lang="en" className="contents">{children}</div>
    </LocaleProvider>
  );
}
