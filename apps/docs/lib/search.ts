import type { SortedResult } from "fumadocs-core/search";

type SearchGroup = {
  page: SortedResult;
  entries: SortedResult[];
};

// The server lists each page before its matching headings and text, so a page opens a group.
function groupResults(results: SortedResult[]): SearchGroup[] {
  const groups: SearchGroup[] = [];
  for (const result of results) {
    const last = groups.at(-1);
    if (result.type === "page" || !last) {
      groups.push({ page: result, entries: [] });
    } else {
      last.entries.push(result);
    }
  }
  return groups;
}

// Results are Markdown; the palette shows them as plain text.
function plainText(content: string) {
  return content.replace(/[`*_]/g, "");
}

export { groupResults, plainText, type SearchGroup };
