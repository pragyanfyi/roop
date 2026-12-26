import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@roop/ui";

export default function NavigationMenuClick() {
  return (
    <NavigationMenu aria-label="Docs" openOnHover={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/components">Components</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger aria-label="More components" />
          <NavigationMenuContent>
            <ul className="grid w-64 gap-1">
              <li>
                <NavigationMenuLink href="/docs/components/tabs">
                  Tabs
                  <NavigationMenuLinkDescription>
                    Switch between related panels, one at a time.
                  </NavigationMenuLinkDescription>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/docs/components/command">
                  Command
                  <NavigationMenuLinkDescription>
                    A search field over a list of commands.
                  </NavigationMenuLinkDescription>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
