export default function ContattiPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Contatti</h1>

      <section className="mt-8">
        <ul className="space-y-3 text-gray-700">
          <li>Telefono: <a className="underline" href="tel:+390281287177">+39 02 8128 7177</a></li>
          <li>Email: <a className="underline" href="mailto:info@marcomoschini.it">info@marcomoschini.it</a></li>
          <li>WhatsApp: <a className="underline" href="https://wa.me/390281287177" target="_blank" rel="noopener noreferrer">Scrivimi su WhatsApp</a></li>
        </ul>
      </section>

      <section id="sanraffaele" className="mt-12">
        <h2 className="text-2xl font-semibold">IRCCS San Raffaele (Milano)</h2>
        <p className="mt-2 text-gray-700">Via Olgettina 60, Milano. Visite e interventi chirurgici su prenotazione ospedaliera.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://maps.google.com/?q=Ospedale+San+Raffaele+Milano" target="_blank" rel="noopener noreferrer">Apri mappa</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="tel:+390281287177">Chiama</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://wa.me/390281287177" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </section>

      <section id="negroli" className="mt-12">
        <h2 className="text-2xl font-semibold">Studio privato - Via Negroli (Milano)</h2>
        <p className="mt-2 text-gray-700">Via Negroli 11, Milano. Ambulatorio privato per consulenze e percorsi personalizzati.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://maps.google.com/?q=Via+Negroli+11+Milano" target="_blank" rel="noopener noreferrer">Apri mappa</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="tel:+390281287177">Chiama</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://wa.me/390281287177" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </section>

      <section id="trento" className="mt-12">
        <h2 className="text-2xl font-semibold">Trento - Tecnomed</h2>
        <p className="mt-2 text-gray-700">Via del Brennero 136, Trento. Consulenze specialistiche e follow-up.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://maps.google.com/?q=Tecnomed+Trento" target="_blank" rel="noopener noreferrer">Apri mappa</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="tel:+390281287177">Chiama</a>
          <a className="rounded-2xl border px-4 py-2 text-sm" href="https://wa.me/390281287177" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
