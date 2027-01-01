import { presetTheme } from "@/lib/preset";

// Answers `/api/preset/<code>` with the theme a shadcn preset stands for. Browsers can't ask
// shadcn themselves: it doesn't allow other sites to.
export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  try {
    const theme = await presetTheme(code);
    if (!theme) return Response.json({ error: "Not a shadcn preset" }, { status: 404 });
    return Response.json(theme, {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    });
  } catch {
    return Response.json({ error: "shadcn didn't answer" }, { status: 502 });
  }
}
