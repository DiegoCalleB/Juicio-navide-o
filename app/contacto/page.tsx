import type { Metadata } from 'next';
import { ContactLine, LegalPage } from '@/components/features/LegalPage';
import { FeedbackForm } from '@/components/features/FeedbackForm';

export const metadata: Metadata = { title: 'Contacto y comentarios', robots: { index: false, follow: true } };

export default function ContactoPage() {
  return (
    <LegalPage title="Cuéntanos qué mejorar" intro="¿Algo no funciona, echas algo de menos o tienes una duda? Escríbenos: lo leemos todo y nos ayuda a mejorar.">
      <section className="rounded-3xl border border-white/10 bg-[#1d0b3a]/80 p-5 shadow-2xl backdrop-blur">
        <FeedbackForm tone="landing" path="/contacto" />
      </section>
      <section className="space-y-1 text-[14px] text-[#fff6dc]/70">
        <p>También puedes escribirnos directamente:</p>
        <ContactLine />
      </section>
    </LegalPage>
  );
}
