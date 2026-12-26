import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaViewport,
  Separator,
} from "@roop/ui";

const tags = Array.from({ length: 40 }, (_, index) => `v1.2.0-beta.${40 - index}`);

export default function ScrollAreaDemo() {
  return (
    <div className="overflow-hidden rounded-md border">
      <ScrollArea className="h-72 w-48">
        <ScrollAreaViewport role="region" aria-label="Tags">
          <ScrollAreaContent>
            <div className="p-4">
              <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
              {tags.map((tag) => (
                <div key={tag}>
                  <div className="text-sm">{tag}</div>
                  <Separator className="my-2" />
                </div>
              ))}
            </div>
          </ScrollAreaContent>
        </ScrollAreaViewport>
        <ScrollAreaScrollbar />
      </ScrollArea>
    </div>
  );
}
