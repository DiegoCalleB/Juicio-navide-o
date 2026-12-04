import type { ReactNode } from 'react';
import { LocaleProvider } from '@/components/LocaleProvider';

/** Todo lo que cuelga de /it va en su idioma (borrador, aún sin indexar). */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider locale="it">
      <div lang="it" className="contents">{children}</div>
    </LocaleProvider>
  );
}
