export default function NeoplasiaRenalePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 space-y-12">
      {/* Hero breve */}
      <section>
        <h1 className="text-3xl font-bold">Neoplasia renale</h1>
        <p className="mt-2 text-gray-700">
          Iter diagnostico completo e chirurgia mini-invasiva con preservazione di parenchima quando possibile.
        </p>
      </section>

      {/* Introduzione */}
      <section className="text-gray-700 space-y-3">
        <p>
          La strategia terapeutica viene personalizzata in base a dimensioni, sede e profilo del paziente.
          Quando indicato, privilegio approcci nephron-sparing e tecniche mini-invasive.
        </p>
      </section>

      {/* Diagnosi */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Diagnosi e stadiazione</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Imaging contrastografico (TC/RM) e valutazione funzionale</li>
          <li>Classificazione del rischio e pianificazione chirurgica</li>
          <li>Discussione multidisciplinare per casi complessi</li>
        </ul>
      </section>

      {/* Trattamenti */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Opzioni chirurgiche</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>Nefrectomia parziale mini-invasiva (quando tecnicamente fattibile)</li>
          <li>Nefrectomia radicale mini-invasiva</li>
          <li>Gestione integrata con oncologia per malattia avanzata</li>
        </ul>
        <p className="mt-3 text-gray-700">
          L obiettivo e preservare funzione renale e ridurre il trauma chirurgico mantenendo efficacia oncologica.
        </p>
      </section>

      {/* Follow-up */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Follow-up</h2>
        <p className="text-gray-700">
          Programmi di controllo personalizzati con imaging periodico e valutazione della funzione renale.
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
