import { Redirect, Route, Switch } from "wouter";
import { MotionConfig } from "motion/react";
import { Layout } from "@/components/Layout";

import Home from "@/pages/Home";
import ProjectE from "@/pages/ProjectE";
import Disha from "@/pages/Disha";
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
  ["/product", "/disha"],
  ["/products", "/disha"],
  ["/products/disha", "/disha"],
  ["/lokah", "/disha"],
  ["/solutions", "/project-e"],
  ["/solutions/netra", "/disha"],
  ["/solutions/nexus", "/disha"],
  ["/solutions/onboard-optical", "/project-e"],
  ["/solutions/optical", "/project-e"],
  ["/netra", "/disha"],
  ["/nexus", "/disha"],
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
          <Route path="/disha" component={Disha} />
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
