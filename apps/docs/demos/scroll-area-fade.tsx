import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaFade,
  ScrollAreaScrollbar,
  ScrollAreaViewport,
} from "@roop/ui";

const releases = [
  { version: "0.8.0", notes: "Adds Waterfall, a trace of spans on one time axis." },
  { version: "0.7.0", notes: "Adds Toolbar, with one tab stop and arrow keys between items." },
  { version: "0.6.0", notes: "Resizable panels can collapse to a rail and save their layout." },
  { version: "0.5.0", notes: "Scroll Area gets edge fades and a jump-to-end button." },
  { version: "0.4.0", notes: "Accordion panels stay findable with the browser's Find." },
  { version: "0.3.0", notes: "Cards take a small size and a muted frame." },
  { version: "0.2.0", notes: "Fixes the focus ring in Safari and adds right-to-left support." },
];

export default function ScrollAreaFadeDemo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-md border">
      <ScrollArea className="h-56">
        <ScrollAreaViewport role="region" aria-label="Release notes">
          <ScrollAreaContent>
            <div className="flex flex-col gap-4 p-4 text-sm">
              {releases.map((release) => (
                <article key={release.version} className="flex flex-col gap-1">
                  <h4 className="font-medium">{release.version}</h4>
                  <p className="text-muted-foreground">{release.notes}</p>
                </article>
              ))}
            </div>
          </ScrollAreaContent>
        </ScrollAreaViewport>
        <ScrollAreaFade edge="top" />
        <ScrollAreaFade edge="bottom" />
        <ScrollAreaScrollbar />
      </ScrollArea>
    </div>
  );
}
