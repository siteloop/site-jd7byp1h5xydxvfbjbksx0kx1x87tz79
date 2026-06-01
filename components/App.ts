import { renderGallery, type Photo } from "./Gallery";

type Content = {
  brand: string;
  tagline: string;
  intro: string;
  gallery: Photo[];
  footer: string;
  [key: string]: unknown;
};

export function renderApp(root: HTMLElement, content: Content): void {
  root.innerHTML = `
    <header class="text-center">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">${escape(content.tagline)}</p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-teal-900 sm:text-5xl">${escape(content.brand)}</h1>
      <p class="mx-auto mt-5 max-w-xl text-lg text-neutral-600">${escape(content.intro)}</p>
    </header>

    <div class="mt-14">
      ${renderGallery(content.gallery, escape)}
    </div>

    <footer class="mt-20 border-t border-teal-100 pt-8 text-center text-sm text-neutral-500">
      ${escape(content.footer)}
    </footer>
  `;
}

function escape(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
