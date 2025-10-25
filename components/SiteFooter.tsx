export default function SiteFooter() {
return (
<footer className="border-t">
<div className="mx-auto max-w-6xl px-4 py-10 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
<p>© {new Date().getFullYear()} Marco Moschini — Milano</p>
<p>
<a href="/privacy" className="underline">Privacy</a> · <a href="/cookie" className="underline">Cookie</a>
</p>
</div>
</footer>
);
}