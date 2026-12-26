import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkDescription,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@roop/ui";

const guides = [
  {
    title: "Get Started",
    href: "/docs",
    description: "A React UI library, distributed as a shadcn registry.",
  },
  {
    title: "Installation",
    href: "/docs/installation",
    description: "Add roop's theme once, then install components one at a time.",
  },
  {
    title: "Theming",
    href: "/docs/theming",
    description: "Use roop's look, or any shadcn preset or tweakcn theme.",
  },
];

const components = [
  {
    title: "Button",
    href: "/docs/components/button",
    description: "Variants, sizes and a pending state.",
  },
  { title: "Dialog", href: "/docs/components/dialog", description: "A window over the page." },
  {
    title: "Field",
    href: "/docs/components/field",
    description: "A label, description and error.",
  },
  {
    title: "Input",
    href: "/docs/components/input",
    description: "A text field, with a group around it.",
  },
  {
    title: "Select",
    href: "/docs/components/select",
    description: "A list to pick one value, or several.",
  },
  { title: "Tabs", href: "/docs/components/tabs", description: "Related panels, one at a time." },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList className="flex-wrap justify-center">
        <NavigationMenuItem value="guides">
          <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1">
              {guides.map((page) => (
                <li key={page.href}>
                  <NavigationMenuLink href={page.href}>
                    {page.title}
                    <NavigationMenuLinkDescription>
                      {page.description}
                    </NavigationMenuLinkDescription>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 sm:w-120 sm:grid-cols-2">
              {components.map((page) => (
                <li key={page.href}>
                  <NavigationMenuLink href={page.href}>
                    {page.title}
                    <NavigationMenuLinkDescription>
                      {page.description}
                    </NavigationMenuLinkDescription>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/hooks">Hooks</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuIndicator />
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
