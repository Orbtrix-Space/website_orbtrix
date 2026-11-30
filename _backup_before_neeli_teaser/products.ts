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
  capabilities: { title: string; body: string }[];
  specs?: [string, string][];
}

export const PRODUCTS: Product[] = [
  {
    slug: "disha",
    name: "DISHA",
    category: "Software",
    line: "Automated mission operations software.",
    tagline: "Mission operations, in one console.",
    summary:
      "DISHA brings monitoring, commanding, flight dynamics and tasking into one workspace, with one scope and one clock. It automates ground operations end to end. A person approves every command.",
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
      { slot: "monitor", title: "Monitor", body: "Every contact in scope, with subsystem health and AI anomaly flags beside it." },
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
    name: "NETRA",
    category: "Software",
    line: "Anomaly detection software.",
    tagline: "Anomaly detection for spacecraft telemetry.",
    summary:
      "NETRA watches every telemetry channel and flags what is not nominal. It learns each spacecraft from one recording of normal operations, so it needs no labelled faults.",
    status: "Part of DISHA. Being tested on public telemetry from ESA and NASA.",
    forms: [
      { src: "/products/netra.bin", pose: { yaw: 0.22, elev: 0.08, sway: 0.16, fit: [0.42, 0.38] } },
      { src: "/products/netra-2.bin", pose: { yaw: 0.32, elev: 0.14, sway: 0.18, fit: [0.46, 0.4] } },
    ],
    story: {
      title: "Six detectors. One answer.",
      body: "Each detector looks for a different kind of fault. Their results are fused into one health score per subsystem, with the sensor responsible named.",
      points: ["Lost packets", "Stuck sensors", "Slow drift", "Sudden spikes", "Channels gone quiet", "Patterns across channels"],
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
    name: "NEXUS",
    category: "Software",
    line: "Mission planning and tasking module.",
    tagline: "Mission planning, from request to plan.",
    summary:
      "NEXUS turns requests into a plan. It works out when each satellite can see each target and station, scores every option, and schedules the task on the best one.",
    status: "In development, as part of DISHA.",
    forms: [
      { src: "/products/nexus.bin", pose: { yaw: 0.3, elev: 0.35, sway: 0.3, fit: [0.42, 0.36] } },
      { src: "/products/nexus-2.bin", pose: { yaw: 0.34, elev: 0.3, sway: 0.18, fit: [0.46, 0.4] } },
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
    tagline: "An AI model built for space missions.",
    summary:
      "Neeli is the AI model at the core of DISHA. It is physics-informed, so its decisions respect orbital and spacecraft constraints. It is mission-agnostic, from Earth observation to rendezvous, GEO and lunar missions.",
    status: "In development.",
    forms: [
      { src: "/products/neeli.bin", pose: { yaw: 0.5, elev: 0.2, sway: 0.3, fit: [0.42, 0.36] } },
      { src: "/products/neeli-2.bin", pose: { yaw: 0.3, elev: 0.35, sway: 0.4, fit: [0.44, 0.38] } },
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
    aliases: ["edge-compute-module"],
    name: "SpaceShield",
    category: "Space Hardware",
    line: "Radiation shielding for compute modules.",
    tagline: "Radiation shielding for compute modules.",
    summary:
      "SpaceShield lets a commercial GPU run in orbit for five years without harming the host spacecraft. Radiation protection, a heat path and fault-recovery electronics sit in one enclosure.",
    status: "Lab tests in progress.",
    forms: [
      { src: "/products/edge-compute-module.bin", pose: { yaw: 0.6, elev: 0.5, sway: 0.22, fit: [0.4, 0.34] } },
      { src: "/products/edge-compute-module-2.bin", pose: { yaw: 0.6, elev: 0.4, sway: 0.18, fit: [0.46, 0.4] } },
    ],
    story: {
      title: "Open it up.",
      body: "Protection above and below the board, a heat path from the GPU to the radiator, and a supervisor that watches every power rail. If the GPU latches up or hangs, the supervisor shuts it down and restarts it, without waiting for the ground.",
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
      ["Builds", "Jetson-class (Orb-Edge-1) and H100-class (E-Node)"],
      ["Status", "Lab testing"],
    ],
  },
  {
    slug: "orb-edge-1",
    name: "Orb-Edge-1",
    category: "Space Hardware",
    line: "Our first edge computer, on NVIDIA Jetson Orin Nano.",
    tagline: "Our first edge computer.",
    summary:
      "Orb-Edge-1 puts an NVIDIA Jetson Orin Nano inside SpaceShield. It is the build we use to prove AI inference in orbit, and the protection around it.",
    status: "In development, for our first in-orbit compute demonstration.",
    forms: [
      { src: "/products/orb-edge-1.bin", pose: { yaw: 0.55, elev: 0.6, sway: 0.22, fit: [0.44, 0.38] } },
      { src: "/products/orb-edge-1-x.bin", pose: { yaw: 0.55, elev: 0.45, sway: 0.18, fit: [0.41, 0.38] } },
    ],
    story: {
      title: "On the bench today. In orbit next.",
      body: "We run our models on the Jetson Orin Nano in the lab: anomaly detection and image processing. The flight build moves the module into SpaceShield, where heat leaves through a heat path instead of a fan.",
    },
    capabilities: [
      {
        title: "AI at the edge",
        body: "Runs Orbtrix models next to the sensor: anomaly detection and image processing.",
      },
      {
        title: "Protected for orbit",
        body: "The Jetson-class build of SpaceShield: radiation protection, heat path and fault recovery.",
      },
      {
        title: "The first step to E-Node",
        body: "What we prove with Orb-Edge-1 carries over to the H100-class build on our E-Node satellites.",
      },
    ],
    specs: [
      ["Compute", "NVIDIA Jetson Orin Nano"],
      ["Enclosure", "SpaceShield"],
      ["Models", "Anomaly detection, image processing"],
      ["Status", "In development"],
    ],
  },
  {
    slug: "neeli-vision",
    name: "Neeli: Vision",
    category: "Onboard Modules",
    line: "Image processing on the satellite.",
    tagline: "Image processing in orbit.",
    summary:
      "Neeli: Vision processes images on the satellite, next to the sensor. It finds what matters in each frame and sends down that, instead of every image.",
    status: "In development, with inference on NVIDIA Jetson in the lab.",
    forms: [
      { src: "/products/neeli-vision.bin", pose: { yaw: 0.5, elev: 0.25, sway: 0.25, fit: [0.4, 0.36] } },
      { src: "/products/neeli-vision-2.bin", pose: { yaw: 0.3, elev: 0.3, sway: 0.2, fit: [0.42, 0.38] } },
    ],
    story: {
      title: "Send down what matters.",
      body: "A satellite collects far more than its link can carry. Neeli: Vision looks at each image on board, marks the regions that matter, and passes those on.",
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
        body: "Made to run on Orb-Edge-1, inside SpaceShield.",
      },
    ],
    specs: [
      ["Runs on", "Orb-Edge-1 (NVIDIA Jetson Orin Nano)"],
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
    status: "In development, with inference on NVIDIA Jetson in the lab.",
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
        body: "Made to run on Orb-Edge-1, inside SpaceShield.",
      },
    ],
    specs: [
      ["Runs on", "Orb-Edge-1 (NVIDIA Jetson Orin Nano)"],
      ["On the ground", "NETRA"],
      ["Status", "In development"],
    ],
  },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug || p.aliases?.includes(slug));
export const productsIn = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const productHref = (slug: string) => `/products/${slug}`;
