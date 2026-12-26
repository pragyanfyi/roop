import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@roop/ui";
import { BlocksIcon, BookOpenIcon, PaletteIcon, PuzzleIcon } from "lucide-react";

const links = [
  { title: "Installation", href: "/docs/installation", Icon: BookOpenIcon },
  { title: "Theming", href: "/docs/theming", Icon: PaletteIcon },
  { title: "Hooks", href: "/docs/hooks", Icon: PuzzleIcon },
  { title: "Blocks", href: "/docs/blocks", Icon: BlocksIcon },
];

export default function NavigationMenuIcons() {
  return (
    <NavigationMenu aria-label="Resources">
      <NavigationMenuList>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48 gap-1">
              {links.map(({ title, href, Icon }) => (
                <li key={href}>
                  <NavigationMenuLink href={href}>
                    <NavigationMenuLinkIcon>
                      <Icon />
                    </NavigationMenuLinkIcon>
                    {title}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
