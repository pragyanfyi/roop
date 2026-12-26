import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@roop/ui";

const groups = [
  {
    value: "overlays",
    label: "Overlays",
    links: ["Dialog", "Drawer", "Popover", "Tooltip"],
  },
  {
    value: "forms",
    label: "Forms",
    links: ["Field", "Input", "Select", "Checkbox"],
  },
];

export default function NavigationMenuVertical() {
  return (
    <NavigationMenu aria-label="Components" orientation="vertical">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components" current>
            Overview
          </NavigationMenuLink>
        </NavigationMenuItem>
        {groups.map((group) => (
          <NavigationMenuItem key={group.value} value={group.value}>
            <NavigationMenuTrigger>{group.label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="flex w-40 flex-col gap-1">
                {group.links.map((link) => (
                  <li key={link}>
                    <NavigationMenuLink href={`/docs/components/${link.toLowerCase()}`}>
                      {link}
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
      <NavigationMenuIndicator />
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
