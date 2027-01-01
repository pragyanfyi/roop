// The site's top-level sections, shown in the header and the mobile menu.
export const mainNav = [
  { title: "Components", href: "/docs/components" },
  { title: "Hooks", href: "/docs/hooks" },
  { title: "Blocks", href: "/docs/blocks" },
  { title: "Themes", href: "/themes" },
] as const;

// Whether `pathname` is inside the section at `href`.
export function isCurrentSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
