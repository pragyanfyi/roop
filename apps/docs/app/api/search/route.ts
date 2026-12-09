import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// A paragraph that's only a JSX tag, like `<ComponentPreview name="…" />`, isn't text to search.
const jsxOnly = /^<[A-Z][\s\S]*\/>$/;

// Answers `/api/search?query=…` with ranked pages, headings and text from every doc page.
export const { GET } = createFromSource(source, {
  async buildIndex(page) {
    const { structuredData } = await page.data.load();
    return {
      id: page.url,
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      structuredData: {
        ...structuredData,
        contents: structuredData.contents.filter((item) => !jsxOnly.test(item.content.trim())),
      },
    };
  },
});
