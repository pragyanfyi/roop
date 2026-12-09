import { Button } from "@roop/ui";
import Link from "next/link";
import { siteDescription } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">roop</h1>
      <p className="text-lg text-muted-foreground">{siteDescription}</p>
      <div className="flex gap-3">
        <Button render={<Link href="/docs" />}>Get started</Button>
        <Button variant="outline" render={<Link href="/docs/components" />}>
          Components
        </Button>
      </div>
    </main>
  );
}
