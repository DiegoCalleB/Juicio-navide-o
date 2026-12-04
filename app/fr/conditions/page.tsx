import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Conditions d’utilisation', robots: { index: false, follow: false } };

export default function TermsPage() {
  return (
    <LegalPage lang="fr" title="Conditions d’utilisation" intro="Quelques règles simples pour que la magie fonctionne bien et reste sûre pour les enfants.">
      <LegalSection title="Ce qu’est ce service">
        <p>Un outil de divertissement familial : les parents écrivent, depuis leur téléphone, les messages que l’enfant reçoit des personnages de Noël. Nous ne sommes pas, et ne représentons pas, une personne réelle ni une marque tierce.</p>
      </LegalSection>
      <LegalSection title="Qui peut l’utiliser">
        <p>Les adultes uniquement. Les enfants utilisent la discussion sous la supervision d’un adulte, responsable de la création du portail et de ce qui y est écrit.</p>
      </LegalSection>
      <LegalSection title="Ce qui n’est pas autorisé">
        <ul className="list-disc space-y-1 pl-5">
          <li>Utiliser le service pour harceler, effrayer, tromper à des fins nuisibles ou contacter des enfants extérieurs à sa propre famille.</li>
          <li>Envoyer des contenus illégaux ou choquants, ou montrant des mineurs de manière inappropriée.</li>
          <li>Tenter d’accéder aux portails d’autrui, surcharger le service ou contourner ses limites.</li>
        </ul>
        <p>Nous pouvons limiter ou fermer les portails qui enfreignent ces règles.</p>
      </LegalSection>
      <LegalSection title="Gratuit pour le moment">
        <p>Pour l’instant le service est gratuit. Si cela change, nous l’indiquerons clairement sur le site avant tout paiement, et personne ne paiera sans y avoir consenti.</p>
      </LegalSection>
      <LegalSection title="Disponibilité">
        <p>Nous faisons de notre mieux pour qu’il fonctionne, surtout le soir du réveillon et le jour de Noël, mais il est fourni « en l’état », sans garantie de disponibilité continue.</p>
      </LegalSection>
      <LegalSection title="Vos contenus">
        <p>Les messages, photos et fichiers vous appartiennent. Nous ne les utilisons que pour faire fonctionner la discussion et les supprimons automatiquement 45 jours après la création du portail, ou après les fêtes (10 janvier) si cette date est postérieure.</p>
      </LegalSection>
      <LegalSection title="Modifications et contact">
        <p>Nous pouvons mettre à jour ces conditions ; les changements importants seront annoncés sur le site.</p>
        <ContactLine lang="fr" />
      </LegalSection>
    </LegalPage>
  );
}
