import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';


export const metadata: Metadata = {
title: 'Dott. Marco Moschini — Urologo a Milano (San Raffaele)',
description:
'Programma dedicato al tumore della vescica presso IRCCS San Raffaele. Chirurgia robotica ed endoscopica, percorsi rapidi per ematuria, follow-up personalizzati.',
openGraph: {
title: 'Dott. Marco Moschini — Urologo a Milano',
description:
'Percorsi rapidi per ematuria e trattamenti d’eccellenza per il tumore della vescica.',
type: 'website',
locale: 'it_IT',
},
};


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="it">
<body className="min-h-screen bg-white text-gray-900">
<SiteHeader />
{children}
<SiteFooter />
</body>
</html>
);
}