import * as React from "react";
import "./index.css";

import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link, Router, usePath } from "@/router";
import { HomePage } from "@/pages/home";
import { AboutPage } from "@/pages/about";
import { SchedulePage } from "@/pages/schedule";
import { ContactPage } from "@/pages/contact";

const ROUTES: Record<string, { title: string; component: React.ComponentType }> = {
  "/": { title: "DVHS Cubing Club", component: HomePage },
  "/about": { title: "About · DVHS Cubing Club", component: AboutPage },
  "/schedule": { title: "Meetings & Competitions · DVHS Cubing Club", component: SchedulePage },
  "/contact": { title: "Contact · DVHS Cubing Club", component: ContactPage },
};

function NotFoundPage() {
  return (
    <div className="container mx-auto max-w-2xl py-32 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted-foreground">
        That page doesn't exist — it may have been renamed. Try one of the links below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/schedule">Meetings & Competitions</Link>
        </Button>
      </div>
    </div>
  );
}

function CurrentPage() {
  const path = usePath();
  const route = ROUTES[path];

  React.useEffect(() => {
    document.title = route?.title ?? "Page not found · DVHS Cubing Club";
  }, [route]);

  const Page = route?.component ?? NotFoundPage;
  return <Page />;
}

export function App() {
  return (
    <Router>
      <Layout>
        <CurrentPage />
      </Layout>
    </Router>
  );
}

export default App;
