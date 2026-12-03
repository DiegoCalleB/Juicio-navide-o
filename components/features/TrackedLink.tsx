'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackClick, type ClickEvent } from '@/lib/clientEvents';

/** Enlace que cuenta cada pulsación (contador propio, sin datos). */
export function TrackedLink({ href, ev, detail, className, children, external = false }: { href: string; ev: ClickEvent; detail?: string; className?: string; children: ReactNode; external?: boolean }) {
  const onClick = () => trackClick(ev, detail);
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>{children}</a>;
  return <Link href={href} onClick={onClick} className={className}>{children}</Link>;
}
