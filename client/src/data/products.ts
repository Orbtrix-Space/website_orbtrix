/* ==========================================================================
   Products. One entry per product page, grouped into three categories.

   Every line here comes from Orbtrix's own documents: the DISHA product
   requirements, the Early Adopter Program, the Orbtrix story, the Edge Compute
   Module design plan and the NETRA benchmark results. Do not add figures,
   customers or claims that are not in those documents.
   ========================================================================== */

export type Category = "Software" | "AI" | "Space Hardware" | "Onboard Modules";

export const CATEGORIES: { name: Category; line: string }[] = [
  { name: "Software", line: "Ground software that runs the mission." },
  { name: "AI", line: "Models built for space missions." },
  { name: "Space Hardware", line: "Hardware that runs AI in orbit." },
  { name: "Onboard Modules", line: "Neeli models that run on the satellite." },
];

/** Pose of a particle form: turn, tilt and roll in radians, sway about the turn, and size. */
export interface Pose {
  yaw: number;
  elev: number;
  roll?: number;
  sway?: number;
  /** Radius as a fraction of the shorter side: [wide screen, tall screen]. */
  fit?: [number, number];
}

export interface Product {
  slug: string;
  /** Old addresses that should open this page. */
  aliases?: string[];
  name: string;
  category: Category;
  /** One line, used in the menu and on the products page. */
  line: string;
  /** The headline under the name. */
  tagline: string;
  /** One short paragraph for the first screen. */
  summary: string;
  /** Where the product stands today, in plain words. */
  status: string;
  /** The two particle forms: the first screen, then the one it becomes on scroll. */
  forms: [{ src: string; pose: Pose }, { src: string; pose: Pose }];
  /** The second screen of the scroll scene. */
  story: { title: string; body: string; points?: string[] };
  /** With modules, the second screen is a row of cards: the first form splits and draws a shape
      inside each (slot names an apps shape in the particle engine). */
  modules?: { slot: "monitor" | "command" | "flight" | "task"; title: string; body: string }[];
  /** An upcoming product: one screen only, a glimpse of what it will do, then the footer. */
  upcoming?: boolean;
  /** One screen only, like an upcoming product, but with Talk to us. The footer follows. */
  single?: boolean;
  /** For an upcoming product: a short paragraph that teases what it will do. */
  teaser?: string;
  /** For an upcoming product: when it ships, shown beside the call to action. */
  release?: string;
  capabilities: { title: string; body: string }[];
  specs?: [string, string][];
  /** Where the software can be used, e.g. "https://netra.orbtrix.space". Shown as "Use the software" beside Talk to us. */
  app?: string;
  /** Path to the datasheet PDF under public/, e.g. "/datasheets/netra.pdf". Without it, the link asks for one through Contact. */
  datasheet?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "disha",
    app: "https://disha.orbtrix.space",
    name: "DISHA",
    category: "Software",
    line: "Automated mission operations software.",
    tagline: "Mission management in one console.",
    summary:
      "DISHA brings monitoring, commanding, flight dynamics and tasking into one workspace, with a seamless integration architecture. It automates ground operations end to end, helping operators focus on strategic decision making.",
    status: "Beta 0.1 is out. A new version ships every month.",
    forms: [
      { src: "/products/disha.bin", pose: { yaw: 0.3, elev: 0.35, sway: 0.3, fit: [0.42, 0.36] } },
      { src: "/products/disha-2.bin", pose: { yaw: 0.2, elev: 0.12, sway: 0.16, fit: [0.4, 0.36] } },
    ],
    story: {
      title: "Four modules. One scope.",
      body: "Set the scope once, a group of satellites and stations, and every module follows it. Work moves from one module to the next instead of being entered twice.",
    },
    modules: [
      { slot: "monitor", title: "Monitor", body: "Every contact in scope, with health and AI anomaly flags." },
      { slot: "command", title: "Commanding", body: "Each command moves from draft to verified. No state is skipped." },
      { slot: "flight", title: "Flight dynamics", body: "Orbits from tracking data, and access windows sent to the scheduler." },
      { slot: "task", title: "Task schedule", body: "Every candidate access is scored, and the reasons are shown." },
    ],
    capabilities: [
      {
        title: "Monitor",
        body: "Every contact in scope, with its station, window and elevation. Subsystem health sits beside the contact, with AI anomaly flags.",
      },
      {
        title: "Commanding",
        body: "Each command moves from draft to verified, and no state is skipped. A command waiting for approval is a state, not an error.",
      },
      {
        title: "Flight dynamics",
        body: "Load objects from the catalogue or from your own elements. Determine orbits from tracking data and publish access windows to the scheduler.",
      },
      {
        title: "Task schedule",
        body: "Take in tasks by form or file. Every candidate access is scored, and the reasons behind the score are shown.",
      },
      {
        title: "A record of every action",
        body: "Who did what, in which module, and when. Refused actions are kept too. Reports export as PDF, CSV or JSON.",
      },
      {
        title: "Runs air-gapped",
        body: "DISHA runs with no outside network and keeps its core functions. It works with your existing ground stations today.",
      },
    ],
  },
  {
    slug: "netra",
    app: "https://netra.orbtrix.space",
    name: "NETRA",
    category: "Software",
    line: "Telemetry intelligence for space missions.",
    tagline: "Telemetry intelligence for space missions.",
    summary:
      "NETRA monitors your spacecraft's telemetry and spots unusual behaviour before it becomes a problem. Upload your telemetry files and NETRA checks every sensor, raises an alarm when something looks wrong, and explains in plain language what it saw and what to check first.",
    status: "Part of DISHA. Being tested on public telemetry from ESA and NASA.",
    forms: [
      { src: "/products/netra.bin", pose: { yaw: 0.3, elev: 0.2, sway: 0.4, fit: [0.4, 0.34] } },
      { src: "/products/netra-2.bin", pose: { yaw: 0.25, elev: 0.12, sway: 0.16, fit: [0.46, 0.4] } },
    ],
    story: {
      title: "Identify. Analyse. Predict.",
      body: "NETRA identifies anomalies and analyses them to find what caused them. It then predicts the chance of related anomalies that could follow, so you can act before they happen.",
    },
    capabilities: [
      {
        title: "Learns each spacecraft",
        body: "NETRA calibrates on one recording of normal operations. It needs no labelled faults and no hand-set limits.",
      },
      {
        title: "Health per subsystem",
        body: "Power, thermal, attitude, onboard computer and communications each get a health score. Recovery after an event is tracked too.",
      },
      {
        title: "Warns before the alarm",
        body: "On slow declines, NETRA shows the trend and an estimate of when a limit will be crossed.",
      },
      {
        title: "Data problems stay data problems",
        body: "A gap in the telemetry is reported as a link problem, never as a spacecraft fault.",
      },
      {
        title: "Answers you can check",
        body: "Its assistant answers a fixed set of questions from the analysis itself. Every number in an answer can be traced to an event.",
      },
      {
        title: "Tested on public data",
        body: "On ESA's OPS-SAT anomaly benchmark, NETRA performs at the level of the best supervised methods, without using labels.",
      },
    ],
    specs: [
      ["Input", "Telemetry as a table: timestamps, channel names, values"],
      ["Calibration", "One recording of normal operations"],
      ["Benchmarks", "ESA OPS-SAT, NASA SMAP and MSL"],
      ["Runs in", "DISHA, or as a service with its own API"],
    ],
  },
  {
    slug: "nexus",
    app: "https://nexus.orbtrix.space",
    name: "NEXUS",
    category: "Software",
    line: "Mission planning and tasking module.",
    tagline: "Mission planning, from request to plan.",
    summary:
      "NEXUS turns requests into a plan. It works out when each satellite can see each target and station, scores every option, and schedules the task on the best one.",
    status: "In development, as part of DISHA.",
    forms: [
      { src: "/products/nexus.bin", pose: { yaw: 0.3, elev: 0.35, sway: 0.3, fit: [0.42, 0.36] } },
      { src: "/products/nexus-2.bin", pose: { yaw: 0.3, elev: 0.25, sway: 0.2, fit: [0.42, 0.36] } },
    ],
    story: {
      title: "A plan you can read.",
      body: "One schedule, shown six ways: as a scheduler, a timeline, a matrix, a sky plot, a map and a list. A task below the feasibility threshold is never scheduled quietly. You replan, or keep the window you asked for.",
    },
    capabilities: [
      {
        title: "Orbit determination",
        body: "Fit an orbit to tracking data and see how well it converged. A fit that did not converge is shown as such and is never used downstream.",
      },
      {
        title: "Access windows",
        body: "Windows for every satellite and station pair, worked out from the current fit and handed to the scheduler.",
      },
      {
        title: "Task intake",
        body: "Payload, mode, geometry, area of interest, priority and the window you want, by form or by file.",
      },
      {
        title: "Scored options",
        body: "Every candidate access is scored against a threshold you set, with the contributions behind the score.",
      },
      {
        title: "Scheduled, and signed",
        body: "A task goes on the best compatible access, with a record of who scheduled it.",
      },
      {
        title: "Standard exports",
        body: "Export orbit products as OPM, OEM or TLE, grouped by time window or by object.",
      },
    ],
  },
  {
    slug: "neeli",
    name: "Neeli",
    category: "AI",
    line: "Agentic AI for space missions.",
    tagline: "An AI model.",
    summary:
      "Neeli is the AI model at the core of DISHA. It is physics-informed, so its decisions respect orbital and spacecraft constraints, and mission-agnostic, from Earth observation to rendezvous, GEO and lunar missions.",
    status: "Release in 2027.",
    upcoming: true,
    teaser:
      "Neeli is a physics-informed AI model for space missions. It works through a team of agents that plan your mission, read the health of your spacecraft and carry out the tasks you hand them. They propose. You approve.",
    release: "2027 release",
    forms: [
      { src: "/products/neeli-brain.bin", pose: { yaw: 0.25, elev: 0.12, sway: 0.2, fit: [0.37, 0.36] } },
      { src: "/products/neeli-brain.bin", pose: { yaw: 0.25, elev: 0.12, sway: 0.2, fit: [0.37, 0.36] } },
    ],
    story: {
      title: "Observe. Decide. Act.",
      body: "Neeli watches the mission, decides what should happen next and proposes the action. A person approves it. Operators reach Neeli from DISHA. Satellites will reach it from orbit, through Project E.",
    },
    capabilities: [
      {
        title: "Physics-informed",
        body: "Decisions are checked against the physics of the orbit and the limits of the spacecraft.",
      },
      {
        title: "Mission-agnostic",
        body: "One model for many mission types: Earth observation, rendezvous and proximity operations, GEO and lunar.",
      },
      {
        title: "Agentic, with a person in the loop",
        body: "Neeli can propose and prepare actions. Commands still need a person to approve them.",
      },
      {
        title: "Reached by API",
        body: "From DISHA, or from a satellite's own flight software. Once Project E is live, the call goes through our constellation.",
      },
      {
        title: "Trained on flight data",
        body: "A model like this needs real flight data, and there is very little of it. We plan to fly our own satellite to collect it.",
      },
      {
        title: "Your models too",
        body: "On Project E, customers will be able to deploy and train their own models behind the same API.",
      },
    ],
    specs: [
      ["Name", "Networked Engine for Evaluation, Logic and Intelligence"],
      ["Used in", "DISHA, and Project E"],
      ["Access", "API"],
    ],
  },
  {
    slug: "spaceshield",
    aliases: ["edge-compute-module", "orb-edge-1"],
    name: "SpaceShield",
    category: "Space Hardware",
    line: "Radiation shielding for edge GPUs.",
    tagline: "Radiation shielding for edge GPUs.",
    summary:
      "SpaceShield lets a commercial edge GPU run in orbit for five years without harming the host spacecraft. Radiation protection, a heat path and fault-recovery electronics sit in one enclosure.",
    status: "2027 release",
    forms: [
      { src: "/products/spaceshield.bin", pose: { yaw: 0.6, elev: 0.45, sway: 0.22, fit: [0.36, 0.27] } },
      { src: "/products/spaceshield-2.bin", pose: { yaw: 0.6, elev: 0.3, sway: 0.18, fit: [0.33, 0.27] } },
    ],
    story: {
      title: "Open it up.",
      body: "Inside is Orbtrix's proprietary radiation shielding method. Protection above and below the board, a heat path from the GPU to the fins on top, and a supervisor that watches every power rail. If the GPU latches up or hangs, the supervisor shuts it down and restarts it, without waiting for the ground.",
    },
    capabilities: [
      {
        title: "Five-year life",
        body: "Designed for five years in orbit. Radiation design uses the worst-case belt environment, so the orbit can be raised later.",
      },
      {
        title: "Safe for the host",
        body: "No contamination, electrical fault, interference or heat leak beyond the bus limits. The bus can always switch the module off and isolate it.",
      },
      {
        title: "Heat to space",
        body: "Heat leaves the GPU through a heat path to the radiator, keeping the chip inside its rated temperature.",
      },
      {
        title: "Recovers on its own",
        body: "Single events are caught and recovered onboard, with no action from the ground.",
      },
      {
        title: "Fits any board",
        body: "A new GPU board needs only a new adapter plate and tile layout.",
      },
      {
        title: "Two builds",
        body: "A Jetson-class build to prove the method in orbit, and an H100-class build for our E-Node satellites.",
      },
    ],
    specs: [
      ["Design life", "5 years"],
      ["Baseline orbit", "800 km"],
      ["Heat load", "Up to about 700 W, node build"],
      ["Builds", "Jetson-class and H100-class (E-Node)"],
      ["Status", "Lab testing"],
    ],
  },
  {
    slug: "neeli-vision",
    name: "Neeli: Vision",
    category: "Onboard Modules",
    line: "Image processing on the satellite.",
    tagline: "Process images in orbit, helping reduce ground bandwidth and cost.",
    summary:
      "Neeli: Vision processes images on the satellite, next to the sensor. It finds what matters in each frame and sends down that, instead of every image.",
    status: "2027 release",
    forms: [
      { src: "/products/neeli-vision.bin", pose: { yaw: 0.6, elev: 0.3, sway: 0.25, fit: [0.36, 0.32] } },
      { src: "/products/neeli-vision-2.bin", pose: { yaw: 0.15, elev: 0.15, sway: 0.14, fit: [0.5, 0.42] } },
    ],
    story: {
      title: "Send down what matters.",
      body: "A satellite collects far more than its link can carry. Neeli: Vision optimises each image on board, compresses it without quality loss, and sends down insights from models trained on our own image data.",
    },
    capabilities: [
      {
        title: "Next to the sensor",
        body: "Images are processed on the satellite, so results do not wait for a ground pass.",
      },
      {
        title: "Less on the link",
        body: "Only what matters goes down, instead of every frame.",
      },
      {
        title: "Built for edge compute",
        body: "Made to run on an edge GPU, inside SpaceShield.",
      },
    ],
    specs: [
      ["Runs on", "NVIDIA Jetson-class edge GPU"],
      ["Part of", "Neeli"],
      ["Status", "In development"],
    ],
  },
  {
    slug: "neeli-telemetry",
    name: "Neeli: Telemetry",
    category: "Onboard Modules",
    line: "Anomaly detection on the satellite.",
    tagline: "Anomaly detection in orbit.",
    summary:
      "Neeli: Telemetry watches the satellite's own telemetry on board and flags faults as they happen, without waiting for a ground pass. It is the onboard counterpart to NETRA.",
    status: "2027 release",
    single: true,
    forms: [
      { src: "/products/neeli-telemetry.bin", pose: { yaw: 0.3, elev: 0.45, sway: 0.25, fit: [0.4, 0.36] } },
      { src: "/products/neeli-telemetry-2.bin", pose: { yaw: 0.25, elev: 0.25, sway: 0.2, fit: [0.34, 0.32] } },
    ],
    story: {
      title: "Health, on board.",
      body: "Every subsystem is watched in orbit. A fault is flagged on board at once, before the next ground pass.",
    },
    capabilities: [
      {
        title: "No wait for a pass",
        body: "Telemetry is checked on board, as it is produced.",
      },
      {
        title: "Built for edge compute",
        body: "Made to run on an edge GPU, inside SpaceShield.",
      },
    ],
    specs: [
      ["Runs on", "NVIDIA Jetson-class edge GPU"],
      ["On the ground", "NETRA"],
      ["Status", "In development"],
    ],
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug || p.aliases?.includes(slug));
export const productsIn = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const productHref = (slug: string) => `/products/${slug}`;
