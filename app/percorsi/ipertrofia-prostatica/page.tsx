export default function IpertrofiaProstaticaPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* Hero breve */}
      <section>
        <h1 className="text-3xl font-bold">Ipertrofia prostatica (BPH / LUTS)</h1>
        <p className="mt-2 text-gray-700">
          Valutazione funzionale completa e terapie su misura, incluse opzioni mini-invasive con laser.
        </p>
      </section>

      {/* Introduzione */}
      <section className="text-gray-700 space-y-3">
        <p>
          Gestisco i disturbi urinari da ipertrofia prostatica con un approccio personalizzato:
          inquadramento accurato dei sintomi (LUTS), impatto sulla qualita di vita e obiettivi terapeutici.
        </p>
      </section>

      {/* Diagnosi */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Diagnosi e inquadramento</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Valutazione sintomatologica e questionari (IPSS)</li>
          <li>Esame obiettivo, PSA, ecografia apparato urinario</li>
          <li>Uroflussometria e valutazione residuo post-minzionale</li>
          <li>Quando indicato: urodinamica e cistoscopia</li>
        </ul>
      </section>

      {/* Trattamenti */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Trattamento personalizzato</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Terapia farmacologica su misura</li>
          <li>Procedure mini-invasive con laser (selezione in base ad anatomia e obiettivi)</li>
          <li>Gestione del catetere e dei sintomi complessi</li>
        </ul>
        <p className="mt-3 text-gray-700">
          L utilizzo di tecnologie laser consente riduzione del sanguinamento e recuperi piu rapidi in molti pazienti.
        </p>
      </section>

      {/* Follow-up */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Follow-up</h2>
        <p className="text-gray-700">
          Il follow-up viene definito in base alla risposta clinica, con controlli periodici dei sintomi,
          uroflussometria e monitoraggio del PSA quando indicato.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center border-t pt-8">
        <h3 className="text-xl font-semibold mb-2">Prenota una valutazione</h3>
        <p className="text-gray-700 mb-4">Disponibile al San Raffaele, in Via Negroli (Milano) e a Trento (Tecnomed).</p>
        <a href="/contatti" className="inline-block bg-black text-white px-6 py-3 rounded-2xl">Contattami</a>
      </section>
    </main>
  );
}
