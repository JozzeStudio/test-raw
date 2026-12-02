// How long each way of building boats has had to get good. Rounded; check before launch.
// years = roughly how long the material has been used for hulls, up to now.
// Printed comes first: it is ours. Names, labels and notes per language are in i18n.ts under `eras`;
// milestones under `milestones`.
export const eras = [
  { id: "printed", years: 4 },
  { id: "fibreglass", years: 75 },
  { id: "concrete", years: 175 },
  { id: "iron", years: 180 },
  { id: "wood", years: 10000 },
] as const;

// Everything before us. Printed boats start from here, not from zero.
export const inherited = 10000;
