export const locales = ["en", "nl", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "rd-lang";

export const localeNames: Record<Locale, string> = { en: "English", nl: "Nederlands", es: "Español" };

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

type Section = { name: string; blurb: string };

export type Dictionary = {
  nav: { shopAll: string; catalog: string; about: string; contact: string; language: string; menu: string };
  hero: { ticker: string; scroll: string; collection: string; season: string; section: string; objects: string };
  grid: { section: string; all: string; whyWePrint: string; sayHi: string; front: string; backToStart: string };
  table: { catalog: string; lead: string; everything: string; fullCatalog: string; object: string; section: string; material: string; price: string };
  sections: Record<"interior" | "decoration" | "office", Section>;
  catalogPage: {
    // {n} is the number of objects
    seeAll: string;
    details: string;
    featuredText: string;
    deckHeading: string;
    deckCount: string;
    seeIt: string;
    bySection: string;
    closeA: string;
    closeB: string;
    closeText: string;
    closeButton: string;
  };
  sectionPage: {
    tags: Record<"interior" | "decoration" | "office", string>;
    // {n} is the number of objects, {name} the section
    heroButton: string;
    details: string;
    mosaicHeading: string;
    fromLabel: string;
    fromCaption: string;
    builtFrom: string;
    printedNextDoor: string;
    sentences: Record<"interior" | "decoration" | "office", string>;
    captions: Record<"interior" | "decoration" | "office", string>;
    alts: Record<"interior" | "decoration" | "office", string>;
    bandsA: string;
    bandsB: string;
    shopAll: string;
    view: string;
    closeA: string;
    closeB: string;
    closeText: string;
    closeButton: string;
  };
  home: {
    line1: string;
    line2: string;
    lead: string;
    shop: string;
    boardHeading: string;
    facts3: [string, string, string];
    // {n} is the number of objects
    shopAll: string;
    pictured: string;
    altFarm: string;
    howHeading: string;
    stages: { name: string; text: string; note?: string }[];
    altDrawing: string;
    pickerHeading: string;
    pickerText: string;
    // {name} is the product name; the chosen colour sits between pickerBefore and pickerAfter
    pickerLegend: string;
    pickerBefore: string;
    pickerAfter: string;
    filaments: Record<"red" | "blue" | "green" | "mustard" | "cream", string>;
    listHeading: string;
    aboutHeading: string;
    aboutLead: string;
    aboutCaption: string;
    altExtruder: string;
    mapAria: string;
    facts: [string, string][];
    ctaText: string;
    ctaWord: string;
    pictures: string;
    via: string;
  };
};

// Product names stay as they are in every language; descriptions are still English for now.
export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: { shopAll: "Shop All", catalog: "Catalog", about: "About", contact: "Contact", language: "Language", menu: "Menu" },
    hero: { ticker: "Designed in-house, layer by layer", scroll: "Scroll down", collection: "Our new collection", season: "Autumn 2026", section: "Section", objects: "objects" },
    grid: { section: "Section", all: "All", whyWePrint: "Why we print", sayHi: "Say hi", front: "Front", backToStart: "Back to the start" },
    table: { catalog: "Catalog", lead: "Every object we design and print, in one list. Layers included.", everything: "Everything", fullCatalog: "The full catalog", object: "Object", section: "Section", material: "Material", price: "Price" },
    catalogPage: {
      seeAll: "See all {n} objects",
      details: "See details",
      featuredText: "Our favourite to start with: it looks like it shouldn't hold you, and it does. The frame is printed in one piece, with the layers left on.",
      deckHeading: "Every object",
      deckCount: "{n} objects, each printed when you order it.",
      seeIt: "See it",
      bySection: "Or browse by section:",
      closeA: "Can't pick?",
      closeB: "Ask us.",
      closeText: "Custom colours and sizes are possible. Tell us what you need and we'll say what can be printed.",
      closeButton: "Contact us",
    },
    sectionPage: {
      tags: {
        interior: "With opinions",
        decoration: "Loud on purpose",
        office: "Out of the box",
      },
      heroButton: "See the {n} objects",
      details: "See details",
      mosaicHeading: "{name}, up close",
      fromLabel: "From",
      fromCaption: "is where {name} starts.",
      builtFrom: "Built from",
      printedNextDoor: "Printed to order, next door at RAW Idea.",
      sentences: {
        interior: "The wobble is only in how it looks. Every chair is tested before it leaves (load to confirm).",
        decoration: "Vases hold water. Bowls hold keys. Bookends hold opinions.",
        office: "The cable channel is printed into the desk, not added after.",
      },
      captions: {
        interior: "A high-back Windsor chair, about 1760. Chairs have had opinions for a while.",
        decoration: "A glazed ceramic vase. People have made loud vases for centuries.",
        office: "A writing desk from the 1870s, with a place for everything.",
      },
      alts: {
        interior: "An 18th-century high-back Windsor chair in dark wood with a tall spindle back",
        decoration: "A tall ceramic vase with green, blue and white glazed patterns",
        office: "A carved 1870s walnut writing desk with shelves and small drawers above the writing surface",
      },
      bandsA: "Every {name} object",
      bandsB: "side by side",
      shopAll: "Shop all",
      view: "View",
      closeA: "Want it in",
      closeB: "another colour?",
      closeText: "Everything is printed to order. Tell us the colour and we'll print it.",
      closeButton: "Ask for a colour",
    },
    home: {
      line1: "Doesn't fit",
      line2: "in a box",
      lead: "RAW Designs: furniture and objects, designed in-house and 3D-printed to order. The layers stay on.",
      shop: "Shop the catalog",
      boardHeading: "Printed, not boxed",
      facts3: ["Printed to order, next door at RAW Idea.", "Layer lines left on. On purpose.", "rPETG and PLA, in poster colours."],
      shopAll: "Shop all {n} objects",
      pictured: "Pictured: a printer farm at Hackerspace Wrocław. Ours is next door, at RAW Idea.",
      altFarm: "Rows of desktop 3D printers on white shelves, with spools of filament above them",
      howHeading: "From drawing to doorstep",
      stages: [
        {
          name: "Drawn",
          text: "Chairs have been drawn like this for two hundred years. Ours start the same way, in-house.",
          note: "Design for a Chair, Gillows of Lancaster, about 1820",
        },
        {
          name: "Printed",
          text: "Then a printer lays it down, one layer at a time, for hours. Next door at RAW Idea.",
          note: "A printer at work, sped up",
        },
        {
          name: "Yours",
          text: "It leaves the printer with every layer showing. That's the point, not a flaw.",
        },
      ],
      altDrawing: "A watercolour design for a wooden side chair with a curved back, about 1820",
      pickerHeading: "Pick your filament",
      pickerText: "Nothing waits on a shelf. Every piece is printed when you order it, so it comes in the colour you pick.",
      pickerLegend: "Filament for the {name}",
      pickerBefore: "The {name} in",
      pickerAfter: " rPETG:",
      filaments: {
        red: "Signal red",
        blue: "Poster blue",
        green: "Pine green",
        mustard: "Mustard",
        cream: "Cream",
      },
      listHeading: "Every object, one list",
      aboutHeading: "Why we print",
      aboutLead: "Furniture usually arrives flat in a box. Ours comes off a printer next door, one layer at a time, and we leave the layers on so you can see how it was made.",
      aboutCaption: "This is the hot end. It melts the filament and lays it down in a bead thinner than a matchstick, then the next layer on top. Pictured: a home-built extruder from 2011.",
      altExtruder: "A home-built 3D printer extruder: clear acrylic frame, a motor on top and the hot nozzle wrapped in tape at the bottom",
      mapAria: "Map of the RAW park, with the print floor at RAW Idea marked",
      facts: [["Printed at", "RAW Idea, next door"], ["Materials", "rPETG and PLA blend"], ["Layer height", "0.2 mm (to confirm)"], ["Lead time", "1–2 weeks (to confirm)"]],
      ctaText: "See every object with its price. Each one is printed when you order it.",
      ctaWord: "Browse",
      pictures: "Pictures:",
      via: "via Wikimedia Commons.",
    },
    sections: {
      interior: { name: "Interior", blurb: "Chairs and tables with opinions." },
      decoration: { name: "Decoration", blurb: "Vases, bowls and bookends that start conversations." },
      office: { name: "Office", blurb: "Desks and storage for people who don't work in a box." },
    },
  },
  nl: {
    nav: { shopAll: "Shop alles", catalog: "Catalogus", about: "Over ons", contact: "Contact", language: "Taal", menu: "Menu" },
    hero: { ticker: "In eigen huis ontworpen, laag voor laag", scroll: "Scroll omlaag", collection: "Onze nieuwe collectie", season: "Herfst 2026", section: "Sectie", objects: "objecten" },
    grid: { section: "Sectie", all: "Alles", whyWePrint: "Waarom we printen", sayHi: "Zeg hoi", front: "Voorpagina", backToStart: "Terug naar het begin" },
    table: { catalog: "Catalogus", lead: "Elk object dat we ontwerpen en printen, in één lijst. Lagen inbegrepen.", everything: "Alles", fullCatalog: "De hele catalogus", object: "Object", section: "Sectie", material: "Materiaal", price: "Prijs" },
    catalogPage: {
      seeAll: "Bekijk alle {n} objecten",
      details: "Bekijk details",
      featuredText: "Onze favoriet om mee te beginnen: hij ziet eruit alsof hij je niet houdt, en dat doet hij wel. Het frame is in één stuk geprint, met de lagen erop.",
      deckHeading: "Elk object",
      deckCount: "{n} objecten, elk geprint als je het bestelt.",
      seeIt: "Bekijk",
      bySection: "Of kijk per sectie:",
      closeA: "Kun je niet kiezen?",
      closeB: "Vraag het ons.",
      closeText: "Eigen kleuren en maten zijn mogelijk. Vertel wat je nodig hebt en we zeggen wat er geprint kan worden.",
      closeButton: "Neem contact op",
    },
    sectionPage: {
      tags: {
        interior: "Met een mening",
        decoration: "Expres luid",
        office: "Buiten de doos",
      },
      heroButton: "Bekijk de {n} objecten",
      details: "Bekijk details",
      mosaicHeading: "{name}, van dichtbij",
      fromLabel: "Vanaf",
      fromCaption: "is waar {name} begint.",
      builtFrom: "Gemaakt uit",
      printedNextDoor: "Op bestelling geprint, naast de deur bij RAW Idea.",
      sentences: {
        interior: "Het wiebelen zit alleen in hoe hij eruitziet. Elke stoel wordt getest voor hij vertrekt (belasting nog te bevestigen).",
        decoration: "Vazen houden water. Schalen houden sleutels. Boekensteunen houden een mening.",
        office: "Het kabelkanaal is in het bureau geprint, niet achteraf toegevoegd.",
      },
      captions: {
        interior: "Een Windsor-stoel met hoge rug, rond 1760. Stoelen hebben al lang een mening.",
        decoration: "Een geglazuurde keramische vaas. Mensen maken al eeuwen luide vazen.",
        office: "Een schrijfbureau uit de jaren 1870, met een plek voor alles.",
      },
      alts: {
        interior: "Een 18e-eeuwse Windsor-stoel met hoge spijlenrug van donker hout",
        decoration: "Een hoge keramische vaas met groen, blauw en wit geglazuurde patronen",
        office: "Een gesneden notenhouten schrijfbureau uit de jaren 1870 met planken en laatjes boven het schrijfblad",
      },
      bandsA: "Elk {name}-object",
      bandsB: "naast elkaar",
      shopAll: "Alles bekijken",
      view: "Bekijk",
      closeA: "Liever in",
      closeB: "een andere kleur?",
      closeText: "Alles wordt op bestelling geprint. Noem de kleur en wij printen hem.",
      closeButton: "Vraag een kleur aan",
    },
    home: {
      line1: "Past niet",
      line2: "in een doos",
      lead: "RAW Designs: meubels en objecten, in eigen huis ontworpen en op bestelling 3D-geprint. De lagen blijven zichtbaar.",
      shop: "Bekijk de catalogus",
      boardHeading: "Geprint, niet ingepakt",
      facts3: ["Op bestelling geprint, naast de deur bij RAW Idea.", "De laaglijnen blijven. Expres.", "rPETG en PLA, in posterkleuren."],
      shopAll: "Alle {n} objecten bekijken",
      pictured: "Op de foto: een printerfarm bij Hackerspace Wrocław. De onze staat naast de deur, bij RAW Idea.",
      altFarm: "Rijen 3D-printers op witte planken, met spoelen filament erboven",
      howHeading: "Van tekening tot voordeur",
      stages: [
        {
          name: "Getekend",
          text: "Stoelen worden al tweehonderd jaar zo getekend. De onze beginnen net zo, in eigen huis.",
          note: "Ontwerp voor een stoel, Gillows of Lancaster, rond 1820",
        },
        {
          name: "Geprint",
          text: "Daarna legt een printer hem laag voor laag neer, urenlang. Naast de deur bij RAW Idea.",
          note: "Een printer aan het werk, versneld",
        },
        {
          name: "Van jou",
          text: "Hij komt van de printer met elke laag zichtbaar. Dat is het punt, geen fout.",
        },
      ],
      altDrawing: "Een aquarelontwerp voor een houten stoel met gebogen rugleuning, rond 1820",
      pickerHeading: "Kies je filament",
      pickerText: "Niets ligt op de plank te wachten. Elk stuk wordt geprint als je het bestelt, dus het komt in de kleur die jij kiest.",
      pickerLegend: "Filament voor de {name}",
      pickerBefore: "De {name} in",
      pickerAfter: " rPETG:",
      filaments: {
        red: "Signaalrood",
        blue: "Posterblauw",
        green: "Dennengroen",
        mustard: "Mosterd",
        cream: "Crème",
      },
      listHeading: "Alle objecten, één lijst",
      aboutHeading: "Waarom we printen",
      aboutLead: "Meubels komen meestal plat in een doos. De onze komen van een printer naast de deur, laag voor laag, en we laten de lagen zitten zodat je ziet hoe het gemaakt is.",
      aboutCaption: "Dit is de hotend. Hij smelt het filament en legt het neer in een streng dunner dan een lucifer, en daarna de volgende laag erbovenop. Op de foto: een zelfgebouwde extruder uit 2011.",
      altExtruder: "Een zelfgebouwde 3D-printerextruder: een doorzichtig acrylframe, een motor bovenop en de hete spuitmond in tape onderaan",
      mapAria: "Kaart van het RAW-park, met de printvloer bij RAW Idea gemarkeerd",
      facts: [["Geprint bij", "RAW Idea, naast de deur"], ["Materialen", "rPETG en PLA-mix"], ["Laaghoogte", "0,2 mm (nog te bevestigen)"], ["Levertijd", "1–2 weken (nog te bevestigen)"]],
      ctaText: "Bekijk alle objecten met hun prijzen. Elk stuk wordt geprint als je het bestelt.",
      ctaWord: "Bekijk",
      pictures: "Beelden:",
      via: "via Wikimedia Commons.",
    },
    sections: {
      interior: { name: "Interieur", blurb: "Stoelen en tafels met een mening." },
      decoration: { name: "Decoratie", blurb: "Vazen, schalen en boekensteunen die een gesprek beginnen." },
      office: { name: "Kantoor", blurb: "Bureaus en opbergers voor mensen die niet in een hokje werken." },
    },
  },
  es: {
    nav: { shopAll: "Ver todo", catalog: "Catálogo", about: "Nosotros", contact: "Contacto", language: "Idioma", menu: "Menú" },
    hero: { ticker: "Diseñado en casa, capa a capa", scroll: "Desliza", collection: "Nuestra nueva colección", season: "Otoño 2026", section: "Sección", objects: "objetos" },
    grid: { section: "Sección", all: "Todo", whyWePrint: "Por qué imprimimos", sayHi: "Saluda", front: "Portada", backToStart: "Volver al inicio" },
    table: { catalog: "Catálogo", lead: "Cada objeto que diseñamos e imprimimos, en una lista. Capas incluidas.", everything: "Todo", fullCatalog: "El catálogo completo", object: "Objeto", section: "Sección", material: "Material", price: "Precio" },
    catalogPage: {
      seeAll: "Ver los {n} objetos",
      details: "Ver detalles",
      featuredText: "Nuestra favorita para empezar: parece que no te va a sostener, y lo hace. El marco va impreso en una pieza, con las capas a la vista.",
      deckHeading: "Todos los objetos",
      deckCount: "{n} objetos, cada uno impreso cuando lo pides.",
      seeIt: "Ver",
      bySection: "O explora por sección:",
      closeA: "¿No sabes cuál?",
      closeB: "Pregúntanos.",
      closeText: "Colores y medidas a medida son posibles. Cuéntanos qué necesitas y te diremos qué se puede imprimir.",
      closeButton: "Contáctanos",
    },
    sectionPage: {
      tags: {
        interior: "Con opinión",
        decoration: "Ruidosa a propósito",
        office: "Fuera de la caja",
      },
      heroButton: "Ver los {n} objetos",
      details: "Ver detalles",
      mosaicHeading: "{name}, de cerca",
      fromLabel: "Desde",
      fromCaption: "es donde empieza {name}.",
      builtFrom: "Hecho de",
      printedNextDoor: "Impreso por encargo, al lado, en RAW Idea.",
      sentences: {
        interior: "El tambaleo está solo en cómo se ve. Cada silla se prueba antes de salir (carga por confirmar).",
        decoration: "Los jarrones guardan agua. Los cuencos, llaves. Los sujetalibros, opiniones.",
        office: "El canal para cables va impreso dentro del escritorio, no añadido después.",
      },
      captions: {
        interior: "Una silla Windsor de respaldo alto, hacia 1760. Las sillas tienen opinión desde hace tiempo.",
        decoration: "Un jarrón de cerámica esmaltada. Llevamos siglos haciendo jarrones ruidosos.",
        office: "Un escritorio de la década de 1870, con un sitio para cada cosa.",
      },
      alts: {
        interior: "Una silla Windsor del siglo XVIII de respaldo alto con husillos, en madera oscura",
        decoration: "Un jarrón alto de cerámica con motivos esmaltados en verde, azul y blanco",
        office: "Un escritorio tallado de nogal de la década de 1870 con estantes y cajoncitos sobre la superficie de escritura",
      },
      bandsA: "Todos los objetos de {name}",
      bandsB: "uno al lado del otro",
      shopAll: "Ver todo",
      view: "Ver",
      closeA: "¿Lo quieres en",
      closeB: "otro color?",
      closeText: "Todo se imprime por encargo. Dinos el color y lo imprimimos.",
      closeButton: "Pide un color",
    },
    home: {
      line1: "No cabe",
      line2: "en una caja",
      lead: "RAW Designs: muebles y objetos diseñados en casa e impresos en 3D por encargo. Las capas se quedan.",
      shop: "Ver el catálogo",
      boardHeading: "Impreso, no empaquetado",
      facts3: ["Impreso por encargo, al lado, en RAW Idea.", "Las líneas de capa se quedan. A propósito.", "rPETG y PLA, en colores de póster."],
      shopAll: "Ver los {n} objetos",
      pictured: "En la foto: una granja de impresoras en Hackerspace Wrocław. La nuestra está al lado, en RAW Idea.",
      altFarm: "Filas de impresoras 3D en estanterías blancas, con bobinas de filamento encima",
      howHeading: "Del dibujo a tu puerta",
      stages: [
        {
          name: "Dibujado",
          text: "Las sillas se dibujan así desde hace doscientos años. Las nuestras empiezan igual, en casa.",
          note: "Diseño para una silla, Gillows of Lancaster, hacia 1820",
        },
        {
          name: "Impreso",
          text: "Luego una impresora la va depositando capa a capa, durante horas. Al lado, en RAW Idea.",
          note: "Una impresora trabajando, acelerada",
        },
        {
          name: "Tuyo",
          text: "Sale de la impresora con todas las capas a la vista. Esa es la gracia, no un defecto.",
        },
      ],
      altDrawing: "Un diseño en acuarela de una silla de madera con respaldo curvo, hacia 1820",
      pickerHeading: "Elige tu filamento",
      pickerText: "Nada espera en una estantería. Cada pieza se imprime cuando la pides, así que llega en el color que elijas.",
      pickerLegend: "Filamento para la {name}",
      pickerBefore: "La {name} en rPETG",
      pickerAfter: ":",
      filaments: {
        red: "Rojo señal",
        blue: "Azul póster",
        green: "Verde pino",
        mustard: "Mostaza",
        cream: "Crema",
      },
      listHeading: "Todos los objetos, una lista",
      aboutHeading: "Por qué imprimimos",
      aboutLead: "Los muebles suelen llegar planos en una caja. Los nuestros salen de una impresora de al lado, capa a capa, y dejamos las capas para que veas cómo se hicieron.",
      aboutCaption: "Esto es el hotend. Funde el filamento y lo deposita en un cordón más fino que una cerilla, y luego la siguiente capa encima. En la foto: un extrusor casero de 2011.",
      altExtruder: "Un extrusor de impresora 3D casero: marco de acrílico transparente, un motor arriba y la boquilla caliente envuelta en cinta abajo",
      mapAria: "Mapa del parque RAW, con la planta de impresión de RAW Idea marcada",
      facts: [["Impreso en", "RAW Idea, al lado"], ["Materiales", "rPETG y mezcla de PLA"], ["Altura de capa", "0,2 mm (por confirmar)"], ["Plazo de entrega", "1–2 semanas (por confirmar)"]],
      ctaText: "Mira todos los objetos con sus precios. Cada uno se imprime cuando lo pides.",
      ctaWord: "Explora",
      pictures: "Imágenes:",
      via: "vía Wikimedia Commons.",
    },
    sections: {
      interior: { name: "Interior", blurb: "Sillas y mesas con opinión." },
      decoration: { name: "Decoración", blurb: "Jarrones, cuencos y sujetalibros que dan de qué hablar." },
      office: { name: "Oficina", blurb: "Escritorios y almacenaje para quien no trabaja dentro de una caja." },
    },
  },
};

export function sectionText(dict: Dictionary, slug: string): Section {
  return dict.sections[slug as keyof Dictionary["sections"]] ?? { name: slug, blurb: "" };
}
