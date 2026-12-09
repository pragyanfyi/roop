import { Button } from "@roop/ui";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { siteDescription } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center gap-6 px-4 py-24 sm:py-32">
      <h1>
        <Logo className="h-12 w-auto sm:h-16" />
      </h1>
      <p className="max-w-xl text-lg text-balance text-muted-foreground">{siteDescription}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button size="lg" render={<Link href="/docs" />}>
          Get started
        </Button>
        <Button size="lg" variant="outline" render={<Link href="/docs/components" />}>
          Components
        </Button>
      </div>
    </main>
  );
}
