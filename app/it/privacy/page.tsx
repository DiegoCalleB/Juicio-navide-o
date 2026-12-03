import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Privacy', robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return (
    <LegalPage lang="it" title="Privacy" intro="Línea Mágica permette a genitori e tutori di creare una chat magica per i propri figli. Ecco cosa conserviamo e perché.">
      <LegalSection title="Chi la usa">
        <p>Genitori, familiari o tutori legali creano e gestiscono ogni portale. Il bambino vede la sua chat solo tramite un link privato che gli dà un adulto.</p>
      </LegalSection>
      <LegalSection title="Cosa conserviamo">
        <ul className="list-disc space-y-1 pl-5">
          <li>Il nome di battesimo del bambino (mai il cognome) e il personaggio scelto.</li>
          <li>I messaggi scritti nella chat, le foto e gli eventuali video inviati.</li>
          <li>Un identificativo tecnico anonimo (hash a senso unico) usato per limitare gli abusi. Non è reversibile.</li>
          <li>Su richiesta del genitore, il suo indirizzo email (per inviargli il link salvato) e, solo se spunta una casella a parte, il suo consenso a novità e offerte, con la data.</li>
        </ul>
        <p>Non chiediamo account, numeri di telefono, indirizzi né posizione. Un genitore o tutore crea il portale e ne è responsabile. In italiano non vengono generate voci.</p>
      </LegalSection>
      <LegalSection title="Servizi che usiamo">
        <p>I dati sono ospitati con Supabase e il servizio funziona su Railway. Le email passano da Resend. Non usiamo tracker pubblicitari.</p>
      </LegalSection>
      <LegalSection title="Chi può vederli">
        <p>Solo chi ha il link del bambino o quello dei genitori. I link sono lunghi e casuali. Conservi il link dei genitori in privato.</p>
      </LegalSection>
      <LegalSection title="Per quanto tempo">
        <p>Le conversazioni si cancellano automaticamente 45 giorni dopo la creazione, o dopo le festività (10 gennaio) se la data è successiva, insieme a foto e file.</p>
      </LegalSection>
      <LegalSection title="I suoi diritti">
        <p>Può chiedere in qualsiasi momento la cancellazione di una conversazione, sapere cosa conserviamo o farci qualsiasi domanda sui suoi dati. Indichi il link del pannello dei genitori per ritrovarla. Può anche eliminare da solo l’intero portale dal pannello.</p>
        <ContactLine lang="it" />
      </LegalSection>
    </LegalPage>
  );
}
