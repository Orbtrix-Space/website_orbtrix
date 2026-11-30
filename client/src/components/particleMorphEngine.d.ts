/** A form the particle field can hold. The site uses star, words, model and apps. */
export type ParticleForm = 'star' | 'words' | 'model' | 'apps' | 'connect' | 'control' | 'compute';

/** A group of the apps form. Each is drawn inside the element marked data-particle-slot="<name>". */
export type ParticleApp = 'satellite' | 'shield' | 'station' | 'market' | 'terminal' | 'link' | 'gateway' | 'monitor' | 'command' | 'flight' | 'task';

/** A 3D model for the model form, as points sampled from its mesh. */
export interface ParticleModel {
  /** URL of the points file: Int16, four per point (x, y, z with 32000 as the model's radius, then alpha out of 1000). */
  src?: string;
  /** The same points given directly, as an Int16Array or a base64 string. Used in place of src. */
  data?: Int16Array | string;
  /** Centre of the model as a fraction of the canvas. A pair of pairs is [wide canvas, tall canvas]. Default: the field's focus. */
  focus?: [number, number] | [[number, number], [number, number]];
  /** Radius of the model as a fraction of the canvas's shorter side. A pair is [wide canvas, tall canvas]. Default: the field's fit. */
  fit?: number | [number, number];
  /** Pose in radians: turn about the vertical axis, tilt toward the viewer, and roll. Defaults 0.95, 0.42, -0.1. */
  yaw?: number;
  elev?: number;
  roll?: number;
  /** How far the model sways about its pose, in radians. Default 0.28. */
  sway?: number;
}

export interface ParticleMorphOptions {
  /** The forms, in order. Default: star alone. With two or more the field morphs between them. */
  shapes?: ParticleForm[];
  /** The model shown by the model form, or a list: each 'model' in shapes takes the next one. Without it the model form is skipped. */
  model?: ParticleModel | ParticleModel[];
  /**
   * The groups of the apps form, in order. The field splits evenly between them, and each group
   * forms its shape in the middle of the element marked data-particle-slot="<name>", as large as
   * that element allows. Default: satellite, shield, station, market.
   */
  apps?: ParticleApp[];
  /** Where to look for the slot elements. Default: the scrub element, or the canvas's parent. */
  /** The star form's customer satellites and their links up to the nodes. false shows the constellation alone, with only the links between its nodes. Default true. */
  starCustomers?: boolean;
  slots?: HTMLElement;
  /** The text of the words form. Default "Control. Connect. Compute." */
  words?: string;
  /** Font family for the words form, drawn at weight 500. Default: the Lato stack. */
  font?: string;
  /**
   * A tall element with the canvas in a sticky stage inside it. Scrolling through it morphs each
   * form into the next, and back. Without it the forms play in turn on a timer.
   */
  scrub?: HTMLElement;
  /** With scrub: the part of the scroll, as fractions from 0 to 1, over which a morph runs. One pair, or one pair per morph. Default [0.1, 0.68]. */
  scrubRange?: [number, number] | [number, number][];
  /** Centre of the form as a fraction of the canvas, [x, y]. Default [0.5, 0.5]. */
  focus?: [number, number];
  /** Radius of the form as a fraction of the canvas's shorter side. A pair is [wide canvas, tall canvas]. Default 0.42. */
  fit?: number | [number, number];
  /** Particles near the pointer light up in amethyst. Default true. */
  glow?: boolean;
  /** Particles move away from the pointer or a finger and spring back, and a click or tap sends a burst. Default false: the site does not use it. */
  interactive?: boolean;
  /** Particles start as a loose cloud and assemble into the first form on load. Default true. */
  intro?: boolean;
  /** Number of particles. Default 6500, or 3400 when the canvas is under 640px wide. */
  count?: number;
  /** Without scrub: time a form is held before the next, in ms. Default 4200. */
  hold?: number;
  /** Without scrub: time a morph takes, in ms. Default 1800. */
  morph?: number;
  /** Particle colour. Default "#ffffff". "currentColor" takes the canvas's text colour and follows it, so the particles change with the theme. The React wrapper passes "currentColor". */
  color?: string;
  /** How far the form leans toward the pointer. 0 turns it off. Default 1. */
  parallax?: number;
  /** Without scrub: set false to change form only through goTo(). Default true. */
  autoplay?: boolean;
  /** Without scrub: the form drawn as one still frame under prefers-reduced-motion. Default: the first form. */
  still?: ParticleForm;
  /**
   * With scrub: called as the scroll moves, with how far through the element it has got, 0 to 1.
   * It is the same smoothed value that drives the morph, so anything tied to it stays in step.
   */
  onProgress?: (progress: number) => void;
  /** Called with the form's name when it becomes the current one. */
  onShape?: (name: ParticleForm, index: number) => void;
}

export interface ParticleMorphHandle {
  /** Morph to a form by name. Not used with scrub. */
  goTo(name: ParticleForm): void;
  /** Move or resize the form. */
  set(next: { focus?: [number, number]; fit?: number | [number, number] }): void;
  /** Names of the forms, in order. */
  shapes: ParticleForm[];
  pause(): void;
  resume(): void;
  /** Stop and remove every listener and observer. */
  destroy(): void;
}

/** Run the particle field on a canvas. The canvas is sized by CSS. */
export declare function particleMorph(canvas: HTMLCanvasElement, options?: ParticleMorphOptions): ParticleMorphHandle;
