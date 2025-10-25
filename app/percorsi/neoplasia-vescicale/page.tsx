export default function NeoplasiaVescicalePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* Hero breve */}
      <section>
        <h1 className="text-3xl font-bold">Neoplasia vescicale</h1>
        <p className="mt-2 text-gray-700">
          Diagnosi e trattamento personalizzato del tumore della vescica:
          approcci endoscopici, chirurgia mini-invasiva e ricerca clinica.
        </p>
      </section>

      {/* Introduzione */}
      <section className="text-gray-700 space-y-3">
        <p>
          Mi occupo quotidianamente della gestione completa del tumore della
          vescica, dalle forme superficiali (NMIBC) a quelle muscolo-invasive
          (MIBC). L obiettivo e offrire a ogni paziente un percorso su misura
          che integri diagnosi accurata, trattamento mini-invasivo e follow-up
          personalizzato.
        </p>
      </section>

      {/* Diagnosi */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Diagnosi e inquadramento</h2>
        <p className="text-gray-700">
          La diagnosi si basa su cistoscopia, citologia urinaria, imaging
          multiparametrico e, quando necessario, resezione endoscopica
          diagnostica (TURB). Ogni caso viene discusso in ambito multidisciplinare
          con radiologi e oncologi per definire la strategia piu appropriata.
        </p>
      </section>

      {/* Trattamenti */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Trattamenti mini-invasivi e chirurgici</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Resezione transuretrale (TURB) con sistemi ad alta definizione</li>
          <li>Trattamenti intravescicali con BCG o farmaci innovativi</li>
          <li>Chirurgia robotica da Vinci per forme muscolo-invasive</li>
          <li>Ricostruzione vescicale ortotopica o derivazioni condotte</li>
        </ul>
        <p className="mt-3 text-gray-700">
          L uso di tecnologie laser e sistemi di visione avanzata consente
          resezioni piu precise e recuperi piu rapidi.
        </p>
      </section>

      {/* Follow-up e ricerca */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Follow-up e ricerca clinica</h2>
        <p className="text-gray-700">
          Il follow-up viene personalizzato in base al rischio di recidiva e
          progressione. I pazienti idonei possono essere arruolati in studi
          clinici dedicati (ad esempio su combinazioni intravescicali innovative,
          microbioma o immunoterapia). Partecipare alla ricerca consente di
          accedere a trattamenti all avanguardia e di contribuire al progresso
          scientifico.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center border-t pt-8">
        <h3 className="text-xl font-semibold mb-2">Prenota una valutazione</h3>
        <p className="text-gray-700 mb-4">
          Le visite sono disponibili al San Raffaele, nello studio di Via Negroli
          a Milano e presso Tecnomed Trento.
        </p>
        <a
          href="/contatti"
          className="inline-block bg-black text-white px-6 py-3 rounded-2xl"
        >
          Contattami
        </a>
      </section>
    </main>
  );
}
