import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";

export default function SiteHeader() {
  return (
    <header className="border-b border-violet-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Finova home" className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-[-0.06em] text-ink">
          <span className="relative grid h-8 w-8 place-items-center rounded-[11px] bg-violet-600 text-white">
            <span className="absolute left-[9px] top-[7px] h-[14px] w-[14px] rotate-45 rounded-[4px] border-[2.5px] border-white" />
            <span className="absolute bottom-[7px] right-[8px] h-[5px] w-[5px] rounded-full bg-violet-200" />
          </span>
          finova
        </Link>
        <nav aria-label="Page navigation" className="flex items-center gap-3">
          <Link href="/pricing" className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:text-violet-700 sm:inline-flex">Pricing</Link>
          <Link href="/#features" className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:text-violet-700 sm:inline-flex">Features</Link>
          <ThemeToggle />
          <Button asChild size="sm" variant="violet">
            <Link href="/sign-up">Get started <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
