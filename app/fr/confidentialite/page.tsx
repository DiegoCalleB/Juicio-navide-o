import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Confidentialité', robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return (
    <LegalPage lang="fr" title="Confidentialité" intro="Línea Mágica permet aux parents et tuteurs de créer une discussion magique pour leurs enfants. Voici ce que nous conservons, et pourquoi.">
      <LegalSection title="Qui l’utilise">
        <p>Les parents, proches ou tuteurs légaux créent et gèrent chaque portail. L’enfant ne voit sa discussion que via un lien privé que lui remet un adulte.</p>
      </LegalSection>
      <LegalSection title="Ce que nous conservons">
        <ul className="list-disc space-y-1 pl-5">
          <li>Le prénom de l’enfant (jamais le nom de famille) et le personnage choisi.</li>
          <li>Les messages écrits dans la discussion, les photos et les éventuelles vidéos envoyées.</li>
          <li>Un identifiant technique anonyme (empreinte à sens unique) servant à limiter les abus. Il n’est pas réversible.</li>
          <li>À la demande du parent, son adresse e-mail (pour lui envoyer son lien) et, seulement s’il coche une case distincte, son accord pour recevoir des nouveautés et offres, avec la date.</li>
        </ul>
        <p>Nous ne demandons ni compte, ni numéro de téléphone, ni adresse, ni localisation. Un parent ou tuteur crée le portail et en est responsable. Aucune voix n’est générée en français.</p>
      </LegalSection>
      <LegalSection title="Services utilisés">
        <p>Les données sont hébergées chez Supabase et le service fonctionne sur Railway. Les e-mails passent par Resend. Nous n’utilisons aucun traceur publicitaire.</p>
      </LegalSection>
      <LegalSection title="Qui peut les voir">
        <p>Seulement les personnes qui ont le lien de l’enfant ou celui des parents. Les liens sont longs et aléatoires. Gardez le lien des parents privé.</p>
      </LegalSection>
      <LegalSection title="Durée de conservation">
        <p>Les conversations sont supprimées automatiquement 45 jours après leur création, ou après les fêtes (10 janvier) si cette date est postérieure, avec leurs photos et fichiers.</p>
      </LegalSection>
      <LegalSection title="Vos droits">
        <p>Vous pouvez demander à tout moment la suppression d’une conversation, savoir ce que nous détenons ou nous poser toute question sur vos données. Indiquez le lien de l’espace parents pour la retrouver. Vous pouvez aussi supprimer vous-même tout le portail depuis l’espace parents.</p>
        <ContactLine lang="fr" />
      </LegalSection>
    </LegalPage>
  );
}
