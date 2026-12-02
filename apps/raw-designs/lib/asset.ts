// A public file's URL. Adds the base path in the GitHub Pages preview build; plain path everywhere else.
// next/image adds it on its own (lib/image-loader.ts); use this for <video>, <source>, poster and CSS urls.
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
