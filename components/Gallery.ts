export type Photo = {
  title: string;
  location: string;
  caption: string;
};

// Alternating green/blue tinted placeholders. Each slot is easy to swap
// for a real <img> once Rhys provides photos.
const TINTS = [
  "from-emerald-200 to-teal-400",
  "from-sky-200 to-blue-400",
  "from-teal-200 to-cyan-500",
  "from-blue-200 to-indigo-400",
  "from-green-200 to-emerald-500",
  "from-cyan-200 to-sky-500",
];

export function renderGallery(photos: Photo[], escape: (s: string) => string): string {
  const cards = photos
    .map((photo, i) => {
      const tint = TINTS[i % TINTS.length];
      return `
        <figure class="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
          <div class="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${tint}">
            <div class="absolute inset-0 flex items-center justify-center">
              <svg class="h-12 w-12 text-white/70" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 7.5c-1.6.3-2.7.3-4 0-2-.5-3.5-1.5-6-1.5-3.6 0-6 2-7.5 4C3 11.5 2 13 2 15c0 1.7 1.3 3 3 3 1 0 1.7-.4 2.3-1 .5 1.2 1.7 2 3.2 2 2.5 0 4.5-2 5-4.5.3-1.6 1-3 2.5-4 1.4-1 3-1.5 4-3z"/>
              </svg>
            </div>
          </div>
          <figcaption class="p-5">
            <h3 class="text-lg font-medium text-teal-900">${escape(photo.title)}</h3>
            <p class="mt-1 text-sm font-medium uppercase tracking-wide text-blue-700/80">${escape(photo.location)}</p>
            <p class="mt-2 text-sm text-neutral-600">${escape(photo.caption)}</p>
          </figcaption>
        </figure>
      `;
    })
    .join("");

  return `
    <section aria-label="Photo gallery" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      ${cards}
    </section>
  `;
}
