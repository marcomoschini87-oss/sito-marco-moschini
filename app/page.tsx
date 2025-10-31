import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl leading-tight">
            Urologia di precisione, cura centrata sul paziente
          </h1>
          <p className="mt-5 text-lg text-gray-700">
            <strong>Chirurgia mini-invasiva e tecnologie avanzate per cure personalizzate.</strong>{" "}
            Trial clinici attivi per migliorare gli outcome e favorire un recupero piu rapido.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contatti" className="btn-brand">Prenota/Contattami</Link>
            <Link href="/percorsi" className="btn-ghost">Scopri i percorsi</Link>
          </div>
          <ul className="mt-6 text-sm text-gray-500 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <li className="flex items-center gap-2">500+ interventi maggiori</li>
            <li className="flex items-center gap-2">Robot da Vinci &amp; Laser</li>
            <li className="flex items-center gap-2">Trial clinici e personalizzazione</li>
          </ul>
        </div>

        {/* Immagine hero con altezza fissa (non collassa) */}
        <div className="relative w-full h-[260px] md:h-[380px] lg:h-[440px] rounded-3xl border overflow-hidden shadow-soft">
          <Image
            src="/marco-hero.jpg"
            alt="Dott. Marco Moschini"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
        </div>
      </section>

      {/* Percorsi clinici principali */}
      <section className="bg-brand.light border-y">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-serif">Percorsi clinici principali</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Neoplasia vescicale (NMIBC / MIBC)", desc: "Diagnosi e stadiazione, TURB avanzata, chirurgia ricostruttiva, follow-up personalizzato. Possibile arruolamento in trial clinici.", href: "/percorsi/neoplasia-vescicale" },
              { title: "Ipertrofia prostatica (BPH / LUTS)", desc: "Valutazione funzionale, terapia su misura, procedure mini-invasive con laser, gestione dei sintomi complessi.", href: "/percorsi/ipertrofia-prostatica" },
              { title: "Neoplasia prostatica", desc: "Diagnosi, active surveillance, chirurgia robotica da Vinci con tecniche nerve-sparing e percorsi personalizzati.", href: "/percorsi/neoplasia-prostatica" },
              { title: "Neoplasia renale", desc: "Iter diagnostico, nefrectomia parziale/radicale mini-invasiva, follow-up e counseling personalizzato.", href: "/percorsi/neoplasia-renale" },
              { title: "Chirurgia robotica prostatica e vescicale", desc: "Prostatectomia e cistectomia radicale con sistema da Vinci, ricostruzioni e tecniche mini-invasive.", href: "/percorsi/chirurgia-robotica" },
            ].map((s) => (
              <Link key={s.title} href={s.href} className="card p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
