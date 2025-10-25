export default function NeoplasiaProstaticaPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* Hero breve */}
      <section>
        <h1 className="text-3xl font-bold">Neoplasia prostatica</h1>
        <p className="mt-2 text-gray-700">
          Diagnosi accurata, active surveillance nei casi selezionati e chirurgia robotica da Vinci con tecniche nerve-sparing.
        </p>
      </section>

      {/* Introduzione */}
      <section className="text-gray-700 space-y-3">
        <p>
          Offro un percorso personalizzato che integra biomarcatori, imaging avanzato e discussione multidisciplinare.
          L obiettivo e scegliere il trattamento migliore per il singolo paziente minimizzando gli effetti collaterali.
        </p>
      </section>

      {/* Diagnosi */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Diagnosi e stadiazione</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>PSA e valutazione del rischio</li>
          <li>Risonanza multiparametrica</li>
          <li>Biopsia mirata (fusion) quando indicata</li>
          <li>Stadiazione e definizione del piano terapeutico</li>
        </ul>
      </section>

      {/* Trattamenti */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Opzioni terapeutiche</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Active surveillance per malattia a basso rischio</li>
          <li>Chirurgia robotica da Vinci con tecniche nerve-sparing</li>
          <li>Terapie complementari in percorsi condivisi con oncologia e radioterapia</li>
        </ul>
        <p className="mt-3 text-gray-700">
          L approccio robotico consente precisione e, nei candidati idonei, un recupero funzionale piu rapido.
        </p>
      </section>

      {/* Follow-up e ricerca */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Follow-up e ricerca clinica</h2>
        <p className="text-gray-700">
          Follow-up strutturato con monitoraggio del PSA e supporto funzionale.
          Possibile arruolamento in studi clinici quando indicato.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center border-t pt-8">
        <h3 className="text-xl font-semibold mb-2">Prenota una valutazione</h3>
        <p className="text-gray-700 mb-4">Sedi: San Raffaele, Via Negroli (Milano), Trento (Tecnomed).</p>
        <a href="/contatti" className="inline-block bg-black text-white px-6 py-3 rounded-2xl">Contattami</a>
      </section>
    </main>
  );
}
