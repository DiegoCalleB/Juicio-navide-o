import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Terms of use', robots: { index: false, follow: false } };

export default function TermsPage() {
  return (
    <LegalPage lang="en" title="Terms of use" intro="A few simple rules so the magic works well and stays safe for children.">
      <LegalSection title="What this service is">
        <p>A family entertainment tool: parents write, from their own phone, the messages their child receives as if they came from Santa or the mischievous elf. We are not, and do not represent, any real person or any third-party brand or character.</p>
      </LegalSection>

      <LegalSection title="Who can use it">
        <p>Adults only. Children use the chat under the supervision of an adult, who is responsible for creating the portal and for what is written in it.</p>
      </LegalSection>

      <LegalSection title="What is not allowed">
        <ul className="list-disc space-y-1 pl-5">
          <li>Using the service to harass, frighten, deceive for harmful purposes, or contact children who are not in your own family.</li>
          <li>Sending illegal or offensive content, or content that shows minors inappropriately.</li>
          <li>Trying to access other people's portals, overloading the service or getting around its limits.</li>
        </ul>
        <p>We may limit or close portals that break these rules.</p>
      </LegalSection>

      <LegalSection title="Free for now">
        <p>For now the service is free. If that changes, we will say so clearly on the site before anything is charged, and nobody will be charged without agreeing first.</p>
      </LegalSection>

      <LegalSection title="Voluntary support">
        <p>If we offer the option to support the project with a contribution, it is voluntary and helps cover costs (servers, voices and other tools). It is not a payment for the service and gives no advantage: everything works the same with or without support. Payment is handled by Stripe; we do not see or store your card details.</p>
      </LegalSection>

      <LegalSection title="Availability">
        <p>We do our best to keep it running, especially on Christmas Eve and Christmas Day, but it is provided "as is", with no guarantee of continuous availability.</p>
      </LegalSection>

      <LegalSection title="Your content">
        <p>The messages, photos and files are yours. We only use them to make the conversation work and delete them automatically 45 days after the portal is created, or after the holidays (10 January) if that is later.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>We may update these terms; important changes will be announced on the site.</p>
        <ContactLine lang="en" />
      </LegalSection>
    </LegalPage>
  );
}
