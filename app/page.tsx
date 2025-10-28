// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import {
  Stethoscope,
  Hospital,
  Building2,
  MapPin,
  Video,
  Bot,
  Microscope,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-sm text-gray-600">
              <Stethoscope className="h-4 w-4" />
              <span>Urologia robotica, laser e ricerca clinica</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              Urologia avanzata e personalizzata
            </h1>
            <p className="text-gray-600 text-[15px]/7">
              Tratto patologie urologiche con approcci mini-invasivi e robotici
              (da Vinci), tecnologie laser e protocolli supportati da evidenze
              scientifiche e trial clinici. Visito a Milano (IRCCS San
              Raffaele, Studio Argonne) e a Trento (Tecnomed), con opzione di
              videoconsulto.
            </p>

            <div className="flex gap-3 pt-2">
              <Link
                href="/contatti"
                className="inline-flex items-center gap-2 rounded-xl bg-black text-white px-4 py-2 text-sm"
              >
                Prenota una visita <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/chi-sono"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
              >
                Scopri di più
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl border overflow-hidden shadow-sm">
            {/* Usa un'immagine 1600x1000 circa in /public/hero.jpg */}
            <Image
              src="/hero.jpg"
              alt="Dott. Marco Moschini in camice"
              width={1600}
              height={1000}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* SEDI */}
      <section className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold mb-6">Sedi di visita</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Card
              icon={<Hospital className="h-5 w-5" />}
              title="IRCCS San Raffaele"
              subtitle="Milano · Via Olgettina"
            />
            <Card
              icon={<Building2 className="h-5 w-5" />}
              title="Studio Argonne"
              subtitle="Via Negroli 51 · Milano"
            />
            <Card
              icon={<MapPin className="h-5 w-5" />}
              title="Tecnomed Trento"
              subtitle="Via Falcone-Borsellino"
            />
            <Card
              icon={<Video className="h-5 w-5" />}
              title="Videoconsulto"
              subtitle="Su appuntamento"
            />
          </div>
        </div>
      </section>

      {/* AREE DI INTERESSE */}
      <section className="border-t bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold mb-6">Aree di interesse</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Card
              icon={<Bot className="h-5 w-5" />}
              title="Chirurgia robotica"
              subtitle="Tecnologia da Vinci, approcci mini-invasivi"
            />
            <Card
              icon={<Stethoscope className="h-5 w-5" />}
              title="Tumori urologici"
              subtitle="Vescica · Prostata · Rene"
            />
            <Card
              icon={<FlaskConical className="h-5 w-5" />}
              title="Terapie laser ed endoscopiche"
              subtitle="Tecniche precise, recupero rapido"
            />
            <Card
              icon={<Microscope className="h-5 w-5" />}
              title="Trial clinici"
              subtitle="Percorsi personalizzati basati su evidenze"
            />
          </div>
        </div>
      </section>

      {/* PERCORSO PAZIENTE */}
      <section className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-semibold mb-6">Il tuo percorso</h2>
          <ol className="grid md:grid-cols-4 gap-4 text-sm">
            <Step n={1} title="Prima visita" desc="Ascolto e raccolta anamnesi" />
            <Step n={2} title="Diagnosi" desc="Esami mirati e stadiazione" />
            <Step n={3} title="Trattamento" desc="Tecniche mini-invasive e robotiche" />
            <Step n={4} title="Follow-up" desc="Controlli personalizzati" />
          </ol>
        </div>
      </section>

      {/* CITAZIONE */}
      <section className="border-t bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <blockquote className="text-center text-lg text-gray-700">
            “Ogni decisione clinica deve basarsi sull’evidenza scientifica,
            ma anche sull’ascolto del paziente.”
          </blockquote>
        </div>
      </section>
    </main>
  );
}

function Card({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{icon}</div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-[13px] text-gray-600">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <li className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-black text-white grid place-items-center text-sm">
          {n}
        </div>
        <div className="font-medium">{title}</div>
      </div>
      <p className="text-[13px] text-gray-600 mt-2">{desc}</p>
    </li>
  );
}
