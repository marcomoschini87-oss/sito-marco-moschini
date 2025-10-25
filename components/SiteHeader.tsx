import { Stethoscope, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-3">
        {/* Blocco brand + sottoriga sedi (nessun nesting di <a>) */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col">
            {/* Solo questa riga è un link alla home */}
            <Link href="/" className="flex items-center gap-2 font-semibold text-xl">
              <Stethoscope className="h-6 w-6" />
              <span>Dott. Marco Moschini</span>
            </Link>

            {/* Sottoriga: link separati, NON dentro il link del brand */}
            <div className="text-[13px] text-gray-600 leading-tight mt-1">
              <Link className="hover:underline" href="/contatti#sanraffaele">
                IRCCS San Raffaele (Milano)
              </Link>
              <span aria-hidden="true"> · </span>
              <Link className="hover:underline" href="/contatti#negroli">
                Studio privato - Via Negroli (Milano)
              </Link>
              <span aria-hidden="true"> · </span>
              <Link className="hover:underline" href="/contatti#trento">
                Trento - Tecnomed
              </Link>
            </div>
          </div>

          {/* CTA in alto a destra */}
          <Link
            href="/contatti"
            className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm hover:bg-gray-50 shrink-0"
          >
            Prenota una visita <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Navbar separata (link singoli, nessun nesting) */}
        <nav className="hidden md:flex items-center gap-6 text-sm mt-3">
          <Link href="/chi-sono" className="hover:text-black">Chi sono</Link>
          <Link href="/percorsi" className="hover:text-black">Percorsi</Link>
          <Link href="/ricerca" className="hover:text-black">Ricerca</Link>
          <Link href="/contatti" className="hover:text-black">Contatti</Link>
        </nav>
      </div>
    </header>
  );
}
