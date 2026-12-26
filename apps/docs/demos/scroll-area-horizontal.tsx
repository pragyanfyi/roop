import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaViewport } from "@roop/ui";

const albums = [
  { title: "Low Tide", artist: "Mara Quinn" },
  { title: "Paper Lanterns", artist: "The Hollows" },
  { title: "Northbound", artist: "Ivo Petrov" },
  { title: "Glasshouse", artist: "June Okafor" },
  { title: "Slow Orbit", artist: "Teodora" },
  { title: "Fieldnotes", artist: "Ansel Ray" },
  { title: "Saltwater", artist: "Lena Brandt" },
];

export default function ScrollAreaHorizontal() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-md border">
      <ScrollArea type="auto">
        <ScrollAreaViewport role="region" aria-label="Albums">
          <ScrollAreaContent>
            <ul className="flex gap-4 p-4">
              {albums.map((album) => (
                <li key={album.title} className="flex w-32 shrink-0 flex-col gap-2">
                  <div className="aspect-square rounded-md bg-muted" />
                  <div className="flex flex-col text-xs">
                    <span className="font-medium">{album.title}</span>
                    <span className="text-muted-foreground">{album.artist}</span>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollAreaContent>
        </ScrollAreaViewport>
        <ScrollAreaScrollbar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
