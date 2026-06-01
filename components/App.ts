type Content = {
  brand: string;
  tagline: string;
  [key: string]: unknown;
};

export function renderApp(root: HTMLElement, content: Content): void {
  root.innerHTML = `
    <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">${escape(content.brand)}</h1>
    <p class="mt-4 text-neutral-600">${escape(content.tagline)}</p>
  `;
}

function escape(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
