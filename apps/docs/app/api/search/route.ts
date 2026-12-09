import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Answers `/api/search?query=…` with ranked pages, headings and text from every doc page.
export const { GET } = createFromSource(source);
