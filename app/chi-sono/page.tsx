import Image from "next/image";

export default function ChiSonoPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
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
        <h1 className="text-3xl font-bold">Dott. Marco Moschini</h1>
        <p className="mt-4 text-gray-700">
          Sono urologo presso l IRCCS San Raffaele di Milano e docente a contratto dell Universita Vita-Salute.
          Mi occupo di chirurgia robotica e laser mini-invasiva; integro protocolli personalizzati e, quando indicato,
          l accesso a trial clinici per migliorare gli outcome e ridurre i tempi di recupero.
        </p>
        <ul className="mt-6 list-disc ml-6 text-gray-700 space-y-2">
          <li>Oltre 500 interventi maggiori come primo operatore</li>
          <li>Membro EAU (YAU) e International Bladder Cancer Group</li>
          <li>Coordinatore di percorsi dedicati a vescica, prostata e rene</li>
        </ul>
      </div>
    </main>
  );
}
