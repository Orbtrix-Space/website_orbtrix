import { Redirect, Route, Switch } from "wouter";
import { MotionConfig } from "motion/react";
import { Layout } from "@/components/Layout";

import Home from "@/pages/Home";
import ProjectE from "@/pages/ProjectE";
import Products from "@/pages/Products";
import Product from "@/pages/Product";
import Mission1 from "@/pages/Mission1";
import Roadmap from "@/pages/Roadmap";
import Team from "@/pages/Team";
import Careers from "@/pages/Careers";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import News from "@/pages/News";
import NewsPost from "@/pages/NewsPost";
import Policy from "@/pages/Policy";
import NotFound from "@/pages/not-found";

/** Old URLs, sent to the closest current page. */
const REDIRECTS: [string, string][] = [
  ["/product", "/products"],
  ["/disha", "/products/disha"],
  ["/lokah", "/products/disha"],
  ["/solutions", "/products"],
  ["/solutions/netra", "/products/netra"],
  ["/solutions/nexus", "/products/nexus"],
  ["/solutions/onboard-optical", "/project-e"],
  ["/solutions/optical", "/project-e"],
  ["/netra", "/products/netra"],
  ["/nexus", "/products/nexus"],
  ["/neeli", "/products/neeli"],
  ["/products/rigel-os", "/project-e"],
  ["/rigel-os", "/project-e"],
  ["/mission", "/mission-1"],
  ["/mission1", "/mission-1"],
  ["/project_e", "/project-e"],
  ["/projecte", "/project-e"],
  ["/people", "/team"],
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/project-e" component={ProjectE} />
          <Route path="/products" component={Products} />
          <Route path="/products/:slug" component={Product} />
          <Route path="/mission-1" component={Mission1} />
          <Route path="/roadmap" component={Roadmap} />
          <Route path="/team" component={Team} />
          <Route path="/careers" component={Careers} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/news" component={News} />
          <Route path="/news/:slug" component={NewsPost} />
          <Route path="/legal">{() => <Policy kind="legal" />}</Route>
          <Route path="/privacy">{() => <Policy kind="privacy" />}</Route>
          {REDIRECTS.map(([from, to]) => (
            <Route key={from} path={from}>
              {() => <Redirect to={to} replace />}
            </Route>
          ))}
          <Route component={NotFound} />
        </Switch>
      </Layout>
    </MotionConfig>
  );
}
