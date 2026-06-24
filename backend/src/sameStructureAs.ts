/**
 * Return true if and only if `other` is an array and has the same nesting
 * structure and same lengths of nested arrays as `thisArray`.
 *
 * See README for the full problem statement and examples, e.g.:
 *   [1, [1, 1]] vs [2, [2, 2]] → true
 *   [1, [1, 1]] vs [[2, 2], 2] → false
 */
export function sameStructureAs(thisArray: unknown[], other: unknown): boolean {
  if (!Array.isArray(other)) {
    return false;
  }

  if ((Array.isArray(thisArray) && !Array.isArray(other)) ||
    (!Array.isArray(thisArray) && Array.isArray(other))
  ) {
    return false;
  }

  if (Array.isArray(thisArray) && Array.isArray(other)) {
    if (thisArray.length !== other.length) {
      return false;
    }

    for (let i = 0; i < thisArray.length; i++) {
      if (!Array.isArray(thisArray[i]) && !Array.isArray(other[i])) {
        continue;
      }

      if (!sameStructureAs(thisArray[i] as unknown[], other[i])) {
        return false;
      }
    }
  }

  return true;
}
