/**
 * Performs a shallow equality check between two arrays.
 * Returns true if both arrays have the same length and all elements are strictly equal.
 */
export function same<T>(a: readonly T[] | undefined, b: readonly T[] | undefined) {
  if (a === b) return true
  if (!a || !b) return false
  if (a.length !== b.length) return false
  return a.every((x, i) => x === b[i])
}
