export default function EmaturiaRapidaPage() {
return (
<main className="mx-auto max-w-6xl px-4 py-16">
<h1 className="text-3xl font-bold">Percorso Ematuria Rapida</h1>
<p className="mt-4 text-gray-700">L’ematuria (sangue nelle urine) va sempre valutata con attenzione. Offriamo un iter completo entro 48–72 ore, con l’obiettivo di identificare rapidamente la causa e impostare il corretto piano terapeutico.</p>
<section className="mt-10">
<h2 className="text-2xl font-semibold">Cosa facciamo (48–72 ore)</h2>
<ol className="mt-4 list-decimal ml-6 text-gray-700 space-y-2">
<li>Anamnesi mirata e revisione esami recenti</li>
<li>Esami urinari e citologia</li>
<li>Ecografia apparato urinario</li>
<li>Cistoscopia flessibile (se indicata)</li>
<li>Referto e piano personalizzato</li>
</ol>
</section>
<section className="mt-10">
<h2 className="text-2xl font-semibold">Prenota ora</h2>
<div className="mt-4 grid sm:grid-cols-2 gap-4">
<a href="tel:+390281287177" className="rounded-2xl border p-4 shadow-sm hover:shadow-md transition text-center">Telefono: +39 02 8128 7177</a>
<a href="https://wa.me/390281287177" className="rounded-2xl border p-4 shadow-sm hover:shadow-md transition text-center">WhatsApp: Scrivimi ora</a>
</div>
</section>
</main>
);
}