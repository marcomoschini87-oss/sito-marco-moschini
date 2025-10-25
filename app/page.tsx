import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Urologia di precisione, cura centrata sul paziente
          </h1>
          <p className="mt-5 text-lg text-gray-700">
            <strong>Chirurgia mini-invasiva e tecnologie avanzate per cure personalizzate.</strong>{" "}
            Trial clinici attivi per migliorare gli outcome e favorire un recupero piu rapido.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contatti" className="inline-flex items-center gap-2 rounded-2xl bg-black text-white px-5 py-3">
              Prenota/Contattami
            </Link>
            <Link href="/percorsi" className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3">
              Scopri i percorsi
            </Link>
          </div>
          <ul className="mt-6 text-sm text-gray-500 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <li className="flex items-center gap-2">500+ interventi maggiori</li>
            <li className="flex items-center gap-2">Robot da Vinci & Laser</li>
            <li className="flex items-center gap-2">Trial clinici e personalizzazione</li>
          </ul>
        </div>

        <div className="rounded-3xl border overflow-hidden shadow-sm relative w-full" style={{aspectRatio:"16/9"}}>
          <Image
            src="/marco-hero.jpg"
            alt="Dott. Marco Moschini, urologo a Milano (San Raffaele)"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-cover"
          />
        </div>
      </section>

      {/* Percorsi clinici principali */}
      <section className="bg-gray-50 border-y">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold">Percorsi clinici principali</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Neoplasia vescicale (NMIBC / MIBC)", desc: "Diagnosi e stadiazione, TURB avanzata, chirurgia ricostruttiva, follow-up personalizzato. Possibile arruolamento in trial clinici.", href: "/percorsi/neoplasia-vescicale" },
              { title: "Ipertrofia prostatica (BPH / LUTS)", desc: "Valutazione funzionale, terapia su misura, procedure mini-invasive con laser, gestione dei sintomi complessi.", href: "/percorsi/ipertrofia-prostatica" },
              { title: "Neoplasia prostatica", desc: "Diagnosi, active surveillance, chirurgia robotica da Vinci con tecniche nerve-sparing e percorsi personalizzati.", href: "/percorsi/neoplasia-prostatica" },
              { title: "Neoplasia renale", desc: "Iter diagnostico, nefrectomia parziale/radicale mini-invasiva, follow-up e counseling personalizzato.", href: "/percorsi/neoplasia-renale" },
              { title: "Chirurgia robotica prostatica e vescicale", desc: "Prostatectomia e cistectomia radicale con sistema da Vinci, ricostruzioni e tecniche mini-invasive.", href: "/percorsi/chirurgia-robotica" },
            ].map((s) => (
              <Link key={s.title} href={s.href} className="rounded-2xl bg-white p-6 border shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Patologie trattate */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold">Patologie trattate</h2>
        <ul className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-gray-700 text-sm">
          {[
            "Tumore della vescica",
            "Ipertrofia prostatica (BPH)",
            "Tumore della prostata",
            "Neoplasia renale",
            "Calcolosi urinaria",
            "Stenosi uretrale",
            "Infezioni urinarie ricorrenti",
          ].map((p) => (
            <li key={p} className="rounded-xl border p-3 bg-white shadow-sm">{p}</li>
          ))}
        </ul>
      </section>

      {/* Anteprima Chi sono */}
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-3xl overflow-hidden border shadow-sm relative w-full" style={{aspectRatio:"4/3"}}>
          <Image
            src="/marco-portrait.jpg"
            alt="Dott. Marco Moschini - profilo professionale"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">Chi sono</h2>
          <p className="mt-4 text-gray-700">
            Sono urologo presso l IRCCS San Raffaele di Milano e docente a contratto dell Universita Vita-Salute.
            Mi occupo di chirurgia robotica e laser mini-invasiva, con un approccio orientato alla personalizzazione della cura e all integrazione con la ricerca clinica.
          </p>
          <Link href="/chi-sono" className="mt-4 inline-block underline text-sm">Leggi di piu →</Link>
        </div>
      </section>
    </main>
  );
}
