// Open-licence pictures of the world of 3D printing and furniture, found with the tasteskill assets script.
// None of them shows a RAW Designs product or place. Replace them with our own photography, then drop the credit.
export type Credit = { title: string; by: string; licence: string; href: string };

export const credits = {
  printerFarm: {
    title: "3D printer farm at Hackerspace Wrocław",
    by: "Majabojarska",
    licence: "CC BY 4.0",
    href: "https://commons.wikimedia.org/wiki/File:3D_printer_farm_at_Hackerspace_Wroc%C5%82aw.jpg",
  },
  chairDesign: {
    title: "Design for a Chair",
    by: "Gillows of Lancaster and London (The Met)",
    licence: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:Design_for_a_Chair_MET_DP807029.jpg",
  },
  timelapse: {
    title: "3D printing time-lapse 2026",
    by: "BoardGamesN3Dprint",
    licence: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:3D_printing_time-lapse_2026.webm",
  },
  extruder: {
    title: "Extruder, complete",
    by: "syvwlch",
    licence: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Extruder,_complete_(5813276256).jpg",
  },
  printedObjects: {
    title: "3DBenchy 3D-printed on a Mass Portal Pharaoh ED (10)",
    by: "3DBenchy",
    licence: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:-3DBenchy_3D-printed_on_a_Mass_Portal_Pharaoh_ED_3D_printer_10_(19900083218).jpg",
  },
  printedLayers: {
    title: "3DBenchy 3D-printed on a Mass Portal Pharaoh ED (07)",
    by: "3DBenchy",
    licence: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:-3DBenchy_3D-printed_on_a_Mass_Portal_Pharaoh_ED_3D_printer_07_(19900171890).jpg",
  },
  windsorChair: {
    title: "High-Back Windsor Chair, c. 1760",
    by: "Art Institute of Chicago",
    licence: "CC0",
    href: "https://www.artic.edu/artworks/105702",
  },
  ceramicVase: {
    title: "Ceramic vase (2024-02-06) 03",
    by: "Vyacheslav Kirillin",
    licence: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Ceramic_vase_(2024-02-06)_03.jpg",
  },
  writingDesk: {
    title: "Writing Desk by Catherine Peachey, 1870s",
    by: "Daderot",
    licence: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:Writing_Desk_by_Catherine_Peachey,_1870s,_American_black_walnut,_mahogany,_black_cherry,_yellow_poplar,_brass_-_Cincinnati_Art_Museum_-_DSC03041.JPG",
  },
  plaFilament: {
    title: "PLA White filament",
    by: "Gary C Martin",
    licence: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:PLA_White_filament.jpg",
  },
} satisfies Record<string, Credit>;

export type CreditId = keyof typeof credits;
