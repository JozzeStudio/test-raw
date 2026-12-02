export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  page: string;
};

// Found pictures of the large-format printing world, not RAW Idea's own work.
// Each one is captioned for what it is and credited in the footer.
// Replace with RAW Idea's own photography as it lands in public/media/images.
const ornl = "Oak Ridge National Laboratory, CC BY 2.0, via Wikimedia Commons";

export const photos = {
  bigPrinter: {
    src: "/media/found/baam-20027498486.webp",
    width: 1920,
    height: 1488,
    alt: "A big-area additive manufacturing printer in a factory hall, a printed car beside it",
    caption: "Big-area additive manufacturing printer, Oak Ridge National Laboratory",
    credit: `"BAAM" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90682485",
  },
  excavator: {
    src: "/media/found/project-ame-32776947013.webp",
    width: 1920,
    height: 1536,
    alt: "A working excavator with a 3D-printed cab and arm, parked on grass",
    caption: "Excavator with a printed cab and boom, Project AME",
    credit: `"Project AME (32776947013)" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90682155",
  },
  excavatorShow: {
    src: "/media/found/project-ame-33434255732.webp",
    width: 1920,
    height: 1280,
    alt: "The printed excavator digging at a trade show in the sun",
    caption: "The printed excavator at work, Project AME",
    credit: `"Project AME (33434255732)" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90682146",
  },
  house: {
    src: "/media/found/assembly-of-the-amie-3d-printed-house.webp",
    width: 1920,
    height: 1536,
    alt: "A worker levels a fitting in the printed ceiling of a 3D-printed house",
    caption: "Fitting out the AMIE printed house",
    credit: `"Assembly of the AMIE 3D-printed house (20894422514)" by ${ornl}`,
    page: "https://commons.wikimedia.org/wiki/File:Assembly_of_the_AMIE_3D-printed_house_(20894422514).jpg",
  },
  car: {
    src: "/media/found/shelby-cobra-that-was-first-3d-printed.webp",
    width: 1920,
    height: 1280,
    alt: "A blue roadster with a 3D-printed body in a white workshop",
    caption: "Roadster with a printed body, Oak Ridge National Laboratory",
    credit: `"Shelby Cobra that was first 3D printed at ORNL" by ENERGY.GOV, public domain, via Wikimedia Commons`,
    page: "https://commons.wikimedia.org/wiki/File:Shelby_Cobra_that_was_first_3D_printed_at_ORNL.jpg",
  },
  engineers: {
    src: "/media/found/2017-p03549-34743784202.webp",
    width: 1920,
    height: 1484,
    alt: "Engineers watch a large printer through its glass enclosure",
    caption: "Engineers at a large printer",
    credit: `"2017-P03549" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=79800899",
  },
  lattice: {
    src: "/media/found/additive-manufacturing-6790413239.webp",
    width: 1920,
    height: 2840,
    alt: "A printed lattice structure lit against black",
    caption: "Printed lattice, light where it can be, strong where it must be",
    credit: `"Additive manufacturing (6790413239)" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90680982",
  },
  partsSet: {
    src: "/media/found/additive-manufacturing-9067742195.webp",
    width: 1920,
    height: 1280,
    alt: "A set of printed functional parts on a dark table",
    caption: "Printed functional parts",
    credit: `"Additive manufacturing (9067742195)" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90680714",
  },
  layers: {
    src: "/media/found/3d-printing-process-developed-at-oak-ridge.webp",
    width: 1920,
    height: 1280,
    alt: "Close-up of a printed plate with round ports, its layers visible",
    caption: "Printed layers, close up",
    credit: `"3D printing process developed at Oak Ridge National Laboratory" by ${ornl}`,
    page: "https://commons.wikimedia.org/w/index.php?curid=90715504",
  },
  bracket: {
    src: "/media/found/metal-3d-printed-component-printed-on-addup.webp",
    width: 1920,
    height: 1536,
    alt: "A printed component with honeycomb channels, split open",
    caption: "A printed component, split to show its inside",
    credit: `"Metal 3D printed component, printed on AddUp machine" by ${ornl}`,
    page: "https://commons.wikimedia.org/wiki/File:Metal_3D_printed_component,_printed_on_AddUp_machine_(49803156356).jpg",
  },
} satisfies Record<string, Photo>;

// RAW Idea's own photograph (public/media/images). Studio background #e2e1df matches --raw-bg.
export const heroArm = {
  src: "/media/images/hero.webp",
  width: 2688,
  height: 1520,
  alt: "A robot-mounted print head for large-format 3D printing, on a plain grey background",
};

export const timelapse = {
  src: "/media/found/3d-printing-time-lapse-2026.webm",
  poster: "/media/found/3d-printing-time-lapse-2026-poster.webp",
  width: 854,
  height: 480,
  credit: `"3D printing time-lapse 2026" by BoardGamesN3Dprint, CC0, via Wikimedia Commons`,
  page: "https://commons.wikimedia.org/wiki/File:3D_printing_time-lapse_2026.webm",
};

export const credits = [...Object.values(photos), timelapse].map(({ credit, page }) => ({ credit, page }));

// RAW Idea's own workshop photographs (public/media/images/workshop). Shown in colour and not credited.
export type OwnPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  own: true;
};

export const workshop = {
  largeFormat: {
    src: "/media/images/workshop/large-format-printing.webp",
    width: 2688,
    height: 1520,
    alt: "RAW Idea's robot-mounted print head for large-format printing, standing on its base",
    caption: "Our large-format print head",
    own: true,
  },
  printingAction: {
    src: "/media/images/workshop/printing-action-2.webp",
    width: 2400,
    height: 3200,
    alt: "The robot arm prints a large part with a triangular inner structure in the RAW Idea workshop",
    caption: "A large part on the print bed",
    own: true,
  },
  printing: {
    src: "/media/images/workshop/printing-1.webp",
    width: 2400,
    height: 3200,
    alt: "The print head lays a hot bead of material onto a dark zigzag part, on a plain light background",
    caption: "The print head at work",
    own: true,
  },
  material: {
    src: "/media/images/workshop/material.webp",
    width: 2400,
    height: 3200,
    alt: "Close-up of a printed surface, its fine layers running in waves",
    caption: "Printed surface, close up",
    own: true,
  },
} satisfies Record<string, OwnPhoto>;
