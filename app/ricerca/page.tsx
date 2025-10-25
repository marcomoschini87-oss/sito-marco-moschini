export default function RicercaPage() {
  const progetti = [
    { title: "Microbioma e risposta a BCG", desc: "Studio traslazionale su correlazioni microbiota e immunita locale in NMIBC." },
    { title: "De-intensificazione NMIBC", desc: "Trial clinici su durata e schema ottimale dei trattamenti intravescicali." },
    { title: "Combinazioni intravescicali innovative", desc: "Mitomicina e strategie immuno in setting selezionati." },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Ricerca e Pubblicazioni</h1>
      <p className="mt-4 text-gray-700">
        Attivita accademica coordinata dal <strong>Prof. Marco Moschini</strong>, Universita Vita-Salute San Raffaele.
        Obiettivo: integrare ricerca traslazionale e clinica per personalizzare la cura e migliorare gli outcome.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {progetti.map((p) => (
          <article key={p.title} className="rounded-2xl border p-6 shadow-sm">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
          </article>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Pubblicazioni recenti</h2>
        <p className="mt-3 text-gray-600 text-sm">
          Elenco completo su{" "}
          <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/?term=moschini+m" target="_blank" rel="noopener noreferrer">
            PubMed
          </a>.
        </p>
      </section>
    </main>
  );
}
