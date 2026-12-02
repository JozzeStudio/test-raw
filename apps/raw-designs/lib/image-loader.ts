// Used only by the GitHub Pages preview build (see next.config.ts): the files are served as they are,
// so the loader only adds the base path. Width and quality are ignored because there is no image server.
export default function pagesImageLoader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
}
