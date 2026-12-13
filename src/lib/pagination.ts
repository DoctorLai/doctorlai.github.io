function pageSegment(number: number): string | undefined {
  return number === 1 ? undefined : `page/${number}`;
}

/** Directory indexes keep their trailing slash; individual tag pages are flat HTML files. */
export function listingUrl(base: string, number: number): string {
  const segment = pageSegment(number);
  if (!segment) return base;
  return base.endsWith('/') ? `${base}${segment}/` : `${base}/${segment}`;
}

/** Static paths for a [...page] route, including the original index even for an empty list. */
export function listingPages<T>(base: string, title: string, items: readonly T[], size: number) {
  if (!Number.isSafeInteger(size) || size < 1) {
    throw new RangeError(`${base}: items per page must be a positive integer, got ${size}`);
  }
  const total = Math.max(1, Math.ceil(items.length / size));
  return Array.from({ length: total }, (_, index) => {
    const current = index + 1;
    return {
      params: { page: pageSegment(current) },
      props: {
        items: items.slice(index * size, current * size),
        title: current === 1 ? title : `${title} · Page ${current}`,
        pagination: {
          current,
          total,
          prev: current > 1 ? listingUrl(base, current - 1) : undefined,
          next: current < total ? listingUrl(base, current + 1) : undefined,
        },
      },
    };
  });
}
