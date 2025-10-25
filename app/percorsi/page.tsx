export default function PercorsiPage() {
  const percorsi = [
    {
      title: "Neoplasia vescicale (NMIBC / MIBC)",
      desc: "Diagnosi e stadiazione, TURB avanzata, chirurgia ricostruttiva, follow-up personalizzato. Possibile arruolamento in trial clinici.",
      href: "/percorsi/neoplasia-vescicale",
    },
    {
      title: "Ipertrofia prostatica (BPH / LUTS)",
      desc: "Valutazione funzionale, terapia su misura, procedure mini-invasive con laser.",
      href: "/percorsi/ipertrofia-prostatica",
    },
    {
      title: "Neoplasia prostatica",
      desc: "Diagnosi, active surveillance, chirurgia robotica da Vinci con tecniche nerve-sparing.",
      href: "/percorsi/neoplasia-prostatica",
    },
    {
      title: "Neoplasia renale",
      desc: "Iter diagnostico, nefrectomia parziale/radicale mini-invasiva, follow-up personalizzato.",
      href: "/percorsi/neoplasia-renale",
    },
    {
      title: "Chirurgia robotica prostatica e vescicale",
      desc: "Prostatectomia e cistectomia radicale con sistema da Vinci, ricostruzioni e tecniche mini-invasive.",
      href: "/percorsi/chirurgia-robotica",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold">Percorsi clinici</h1>
      <p className="mt-4 text-gray-700">
        Ogni percorso e pensato per garantire rapidita diagnostica e trattamento
        personalizzato, integrando quando opportuno l accesso a trial clinici e
        tecnologie mini-invasive (robot da Vinci, laser).
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {percorsi.map((p) => (
          <a
            key={p.title}
            href={p.href}
            className="rounded-2xl bg-white p-6 border shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="mt-2 text-gray-600 text-sm">{p.desc}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
