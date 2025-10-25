export default function ChirurgiaRoboticaPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* Hero breve */}
      <section>
        <h1 className="text-3xl font-bold">Chirurgia robotica prostatica e vescicale</h1>
        <p className="mt-2 text-gray-700">
          Interventi con sistema da Vinci per prostatectomia e cistectomia radicale, ricostruzioni e tecniche mini-invasive.
        </p>
      </section>

      {/* Introduzione */}
      <section className="text-gray-700 space-y-3">
        <p>
          Utilizzo la piattaforma robotica per aumentare precisione, controllo e visione intraoperatoria.
          L obiettivo e ottimizzare risultati oncologici e funzionali riducendo morbilita e tempi di recupero.
        </p>
      </section>

      {/* Indicazioni e approccio */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Indicazioni e pianificazione</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Prostatectomia radicale con tecniche nerve-sparing nei candidati idonei</li>
          <li>Cistectomia radicale con ricostruzione (derivazioni o neovescica)</li>
          <li>Selezione del paziente e counseling preoperatorio personalizzato</li>
        </ul>
      </section>

      {/* Recupero e follow-up */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Recupero e follow-up</h2>
        <p className="text-gray-700">
          Percorsi di riabilitazione mirati e monitoraggio funzionale. Possibile accesso a studi clinici quando appropriato.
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
