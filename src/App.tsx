import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APITester } from "./APITester";

import "./index.css";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationLabelLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

import logo from "./logo.svg";
import reactLogo from "./react.svg";
import { Link } from "lucide-react";
import { Label } from "./components/ui/label";


export function App() {
  return (
    <div className="p-8 text-center relative z-10 w-screen h-screen flex justify-start items-center flex-col">
      <div className="container flex items-center justify-between text-center mx-auto mb-8">
        <NavigationMenu className="container flex text-center flex-1">
          <NavigationLabelLink href="/"><div className="flex flex-col gap-1 text-left">
            <Label className="text-lg">Cubing at DVHS</Label>
          </div> </NavigationLabelLink>
        </NavigationMenu>
        <NavigationMenu className="container flex text-center flex-1">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Competitions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-96">
                  <ListItem href="/docs" title="Introduction">
                    Re-usable components built with Tailwind CSS.
                  </ListItem>
                  <ListItem href="/docs/installation" title="Installation">
                    How to install dependencies and structure your app.
                  </ListItem>
                  <ListItem href="/docs/primitives/typography" title="Typography">
                    Styles for headings, paragraphs, lists...etc
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <APITester></APITester>
    </div>);
}

export default App;

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink><div className="flex flex-col gap-1 text-left">
        <div className="leading-none font-medium">{title}</div>
        <div className="line-clamp-2 text-muted-foreground text-base">{children}</div>
      </div> </NavigationMenuLink>
    </li>
  )
}