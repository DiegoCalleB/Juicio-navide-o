import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Privacy', robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return (
    <LegalPage lang="en" title="Privacy" intro="Línea Mágica lets parents and guardians create a magical chat for their children. Here is what we keep, and why.">
      <LegalSection title="Who uses it">
        <p>Parents, carers or legal guardians create and manage each portal. The child only sees their chat through a private link that an adult gives them.</p>
      </LegalSection>

      <LegalSection title="What we store">
        <ul className="list-disc space-y-1 pl-5">
          <li>The child's first name (never a surname) and the character chosen.</li>
          <li>The messages written in the chat, the photos, and any audio or video sent through it.</li>
          <li>If the parent sets one, a nickname for the family. No surname is needed.</li>
          <li>If the parent says so, whether the child can read yet (to show text in capital letters).</li>
          <li>An anonymous technical identifier (a one-way hash) used to limit abuse. It cannot be reversed.</li>
          <li>If a parent asks for it, their email address (to send them their saved link) and, only if they tick a separate box, their "yes" to news and offers with the date.</li>
        </ul>
        <p>We do not ask for accounts, phone numbers, addresses or location. We do not collect personal data directly from children for any other purpose: a parent or guardian creates the portal and is responsible for it. No voices are generated with artificial intelligence in the English version.</p>
      </LegalSection>

      <LegalSection title="Services we use">
        <p>Data is hosted with Supabase and the service runs on Railway. Email is sent through Resend. We do not use advertising trackers.</p>
      </LegalSection>

      <LegalSection title="Who can see it">
        <p>Only people who have the child's link or the parents' link. The links are long and random. Keep the parents' link private and do not share it with children.</p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>Conversations are deleted automatically 45 days after they are created, or after the holidays (10 January) if that is later, together with their photos and files.</p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>You can ask at any time for a conversation to be deleted, to see what we hold, or to ask any question about your data. Include the parents' panel link so we can find it. You can also delete the whole portal yourself from the parents' panel.</p>
        <ContactLine lang="en" />
      </LegalSection>
    </LegalPage>
  );
}
