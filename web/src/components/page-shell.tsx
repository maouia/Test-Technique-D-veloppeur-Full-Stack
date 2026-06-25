import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
  children: React.ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <div className="min-h-screen bg-transparent">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <Link
              href="/opportunities"
              className="flex items-center gap-3 text-lg font-semibold tracking-tight"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm">
                CM
              </span>
              <span>
                CRM Module
                <span className="block text-xs font-medium text-muted-foreground">
                  Sales workspace
                </span>
              </span>
            </Link>
            <nav className="flex items-center gap-2 rounded-full border border-border/70 bg-background/80 p-1 text-sm text-muted-foreground shadow-sm">
              <Link
                href="/opportunities"
                className="rounded-full px-3 py-1.5 transition-colors hover:bg-muted hover:text-foreground"
              >
                Opportunities
              </Link>
              <Link
                href="/clients"
                className="rounded-full px-3 py-1.5 transition-colors hover:bg-muted hover:text-foreground"
              >
                Clients
              </Link>
            </nav>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link href="/clients/new">New client</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/opportunities/new">New opportunity</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">{children}</main>
    </div>
  );
}
