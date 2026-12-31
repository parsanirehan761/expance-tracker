import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-violet-100 bg-white px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Finova Financial, Inc.</span>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacy" className="hover:text-violet-700">Privacy</Link>
          <Link href="/security" className="hover:text-violet-700">Security</Link>
          <Link href="/terms" className="hover:text-violet-700">Terms</Link>
          <Link href="/contact" className="hover:text-violet-700">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
