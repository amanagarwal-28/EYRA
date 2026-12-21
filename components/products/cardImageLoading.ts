/** How a product card loads its main photo. Shared by server and client grids. */
export type CardImageLoading = "lazy" | "eager" | "high";

/** Loading hint by grid position: the first `eager` cards load at once, the first two (a phone row) first of all. */
export function cardImageLoading(index: number, eager: number): CardImageLoading {
  if (index >= eager) return "lazy";
  return index < 2 ? "high" : "eager";
}
