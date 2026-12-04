import type { Metadata } from 'next';
import { ContactLine, LegalPage, LegalSection } from '@/components/features/LegalPage';

export const metadata: Metadata = { title: 'Condizioni d’uso', robots: { index: false, follow: false } };

export default function TermsPage() {
  return (
    <LegalPage lang="it" title="Condizioni d’uso" intro="Poche regole semplici perché la magia funzioni bene e resti sicura per i bambini.">
      <LegalSection title="Cos’è questo servizio">
        <p>Uno strumento di intrattenimento familiare: i genitori scrivono, dal proprio telefono, i messaggi che il bambino riceve dai personaggi del Natale. Non siamo, né rappresentiamo, alcuna persona reale o marchio di terzi.</p>
      </LegalSection>
      <LegalSection title="Chi può usarlo">
        <p>Solo adulti. I bambini usano la chat sotto la supervisione di un adulto, responsabile della creazione del portale e di ciò che vi si scrive.</p>
      </LegalSection>
      <LegalSection title="Cosa non è consentito">
        <ul className="list-disc space-y-1 pl-5">
          <li>Usare il servizio per molestare, spaventare, ingannare a fini dannosi o contattare bambini che non fanno parte della propria famiglia.</li>
          <li>Inviare contenuti illeciti o offensivi, o che mostrino minori in modo inappropriato.</li>
          <li>Tentare di accedere ai portali altrui, sovraccaricare il servizio o aggirarne i limiti.</li>
        </ul>
        <p>Possiamo limitare o chiudere i portali che violano queste regole.</p>
      </LegalSection>
      <LegalSection title="Gratis per ora">
        <p>Per ora il servizio è gratuito. Se cambierà, lo diremo chiaramente sul sito prima di addebitare qualsiasi cosa, e nessuno pagherà senza aver accettato.</p>
      </LegalSection>
      <LegalSection title="Disponibilità">
        <p>Facciamo il possibile perché funzioni, soprattutto la Vigilia e il giorno di Natale, ma è offerto «così com’è», senza garanzia di disponibilità continua.</p>
      </LegalSection>
      <LegalSection title="I suoi contenuti">
        <p>Messaggi, foto e file sono Suoi. Li usiamo solo per far funzionare la conversazione e li cancelliamo automaticamente 45 giorni dopo la creazione del portale, o dopo le festività (10 gennaio) se la data è successiva.</p>
      </LegalSection>
      <LegalSection title="Modifiche e contatti">
        <p>Possiamo aggiornare queste condizioni; i cambiamenti importanti saranno annunciati sul sito.</p>
        <ContactLine lang="it" />
      </LegalSection>
    </LegalPage>
  );
}
