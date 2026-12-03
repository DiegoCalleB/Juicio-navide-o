import type { ReactNode } from 'react';
import { LocaleProvider } from '@/components/LocaleProvider';

/** Todo lo que cuelga de /fr va en su idioma (borrador, aún sin indexar). */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider locale="fr">
      <div lang="fr" className="contents">{children}</div>
    </LocaleProvider>
  );
}
